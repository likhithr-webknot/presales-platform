# SPRINTS.md — Presales Orchestrator

## Sprint Plan Overview

| Sprint | Phase | Owner | Focus |
|--------|-------|-------|-------|
| Sprint 0 | Architecture & Planning | Atlas, Kira, Goku | SPEC, HLD, LLD, sprint planning, review and sign-off |
| Sprint 1 | Design & Prototyping | Pixel, Stratos | Design system, screen specs, runnable React prototype, dev/staging environment baseline |
| Sprint 2 | Development | Forge, Nova, Stratos | Foundation implementation: auth, app shell, engagements, intake, core infra |
| Sprint 3 | Development | Forge, Nova, Sage, Stratos | Artifact workspace, approvals, versioning, diff, async jobs, AI generation foundation |
| Sprint 4 | Development | Forge, Nova, Sage, Stratos | Proposal/defense/SOW flows, compliance scoring, integrations, notification workflows |
| Sprint 5 | QA & Deployment | Stratos, Warden, Sentinel, Nova, Forge, Sage | Hardening, regression, performance, production deployment, final sign-off |

## Delivery Rules
- Sprint 1 contains all Pixel design and prototype work. No Pixel tasks appear after Sprint 1.
- Sprint 2+ starts only after Sprint 1 prototype runs locally and Vijay approves the look in browser.
- No sprint starts until the previous sprint has both **Warden REVIEW_PASS** and **Sentinel QA_PASS**.
- All tasks are sized to roughly 1–3 days.
- Status values use: `planned`, `in_progress`, `done`, `blocked`.

---

## Sprint 0 — Architecture & Planning
**Phase:** Architecture & Planning  
**Goal:** Complete architecture, implementation detail, and executable sprint sequencing.

| ID | Title | Priority | Status | Assignee Role | Description |
|----|-------|----------|--------|---------------|-------------|
| T001 | Finalize product specification and active team | P0 | done | Goku | Confirm scope, user stories, non-functional requirements, screens, and active specialist roster for the project. |
| T002 | Produce high-level architecture | P0 | done | Atlas | Define modular monolith architecture, deployment target, integration boundaries, and core technical decisions. |
| T003 | Produce low-level design | P0 | done | Atlas | Define DB schema, API contracts, route structure, async jobs, adapter interfaces, and specialist implementation details. |
| T004 | Create executable sprint plan | P0 | done | Kira | Translate SPEC, HLD, and LLD into phased sprints with dependencies, gates, and specialist ownership. |
| T005 | Architecture review gate | P0 | done | Warden | Review HLD and LLD for completeness, implementation clarity, architectural consistency, and risk gaps before execution. |
| T006 | Planning QA gate | P0 | done | Sentinel | Validate sprint sequencing, gate coverage, and plan completeness against product process requirements. |

**Acceptance Criteria**
- [x] SPEC, HLD, and LLD exist and are implementation-ready.
- [x] Active team is locked to Pixel, Forge, Nova, Warden, Sentinel, Stratos, and Sage in addition to core owners.
- [x] Sprint plan is ready for Goku review and Vijay sign-off.
- [x] Warden review gate completed.
- [x] Sentinel QA gate completed.

---

## Sprint 1 — Design & Prototyping
**Phase:** Design & Prototyping  
**Goal:** Deliver the approved frontend shell and baseline environments so development can start cleanly.

| ID | Title | Priority | Status | Assignee Role | Description |
|----|-------|----------|--------|---------------|-------------|
| T007 | Define design system tokens and UI primitives | P0 | planned | Pixel | Create `design/design-system.md` covering palette, typography, spacing, form states, badges, tables, cards, status chips, and accessibility guidelines for the internal app. |
| T008 | Design engagement management screens | P0 | planned | Pixel | Create screen specs for login, engagement list, engagement dashboard, and gate status view with mobile and desktop behaviors. |
| T009 | Design intake and artifact review screens | P0 | planned | Pixel | Create screen specs for conversational intake, artifact review workspace, version history, and diff view including loading, empty, and error states. |
| T010 | Design approval workflow screens | P1 | planned | Pixel | Create screen specs for approval inbox, reviewer review page, Sales Head approval view, and SOW walkthrough screens. |
| T011 | Build runnable React prototype shell | P0 | planned | Pixel | Scaffold Vite + React + TypeScript + Tailwind + React Router prototype with navigation, shared layout, and reusable base components. |
| T012 | Build prototype pages with realistic dummy data | P0 | planned | Pixel | Implement all spec-listed screens as real React routes using realistic dummy engagement, artifact, and approval data. |
| T013 | Add prototype states and interaction mocks | P0 | planned | Pixel | Show loading skeletons, empty states, inline validation, approval actions, status badges, and section-level revision interactions without real API calls. |
| T014 | Provision dev/staging environment baseline | P0 | planned | Stratos | Stand up initial AWS/dev infrastructure plan, shared environment config, S3 bucket strategy, RDS plan, and environment variables contract for dev and staging. |
| T015 | Create base CI pipeline and container skeleton | P0 | planned | Stratos | Add initial GitHub Actions flow for install, lint, typecheck, test, and build; define Docker baseline and deployment placeholders for app and worker. |
| T016 | Publish local dev onboarding and env docs | P1 | planned | Stratos | Document local setup, environment files, secrets handling approach, branch-to-environment flow, and how builders use dev/staging safely. |
| T017 | Sprint 1 design review gate | P0 | planned | Warden | Review prototype structure, component reuse, route coverage, and alignment with SPEC/HLD/LLD before approving handoff to dev. |
| T018 | Sprint 1 prototype QA gate | P0 | planned | Sentinel | Verify all screens render, key states exist, navigation works, and responsive behavior is acceptable for Vijay review. |

**Acceptance Criteria**
- [ ] `npm run dev` starts the prototype without errors.
- [ ] Every screen from SPEC is available via React Router.
- [ ] Design system and component primitives are documented and reflected in the prototype.
- [ ] Dev and staging setup baseline exists for Sprint 2 builders.
- [ ] Warden review gate passes.
- [ ] Sentinel QA gate passes.
- [ ] Vijay opens the prototype in browser and approves the look before Sprint 2 starts.

---

## Sprint 2 — Foundation Implementation
**Phase:** Development  
**Goal:** Convert the approved prototype into the working app foundation with auth, core data model, engagement flows, and deployable environments.

| ID | Title | Priority | Status | Assignee Role | Description |
|----|-------|----------|--------|---------------|-------------|
| T019 | Scaffold Next.js monolith and shared architecture | P0 | planned | Forge | Set up the main app repository structure, TypeScript strict config, module boundaries, validation utilities, logging, and core server conventions from the LLD. |
| T020 | Implement Prisma schema and initial migrations | P0 | planned | Forge | Create core enums and tables for users, engagements, intake sessions, uploaded files, artifacts, jobs, notifications, and audit foundations needed for Sprint 2 flows. |
| T021 | Implement Google SSO and RBAC bootstrap | P0 | planned | Forge | Add Auth.js/OIDC login, allowed-domain guardrails, user bootstrapping, role mapping, and protected route/session helpers. |
| T022 | Build engagement APIs and stage-safe domain services | P0 | planned | Forge | Implement engagement list/detail/create/update APIs, membership checks, and initial stage transition validation service stubs. |
| T023 | Build intake session and file upload APIs | P0 | planned | Forge | Implement conversational intake session creation, message append flow, multipart uploads to storage, and job enqueue hooks for extraction/transcript import. |
| T024 | Create app shell from approved prototype | P0 | planned | Nova | Port Pixel’s approved layout, navigation, theming, and reusable base components into Next.js without redesigning. |
| T025 | Build auth and engagement list/detail screens | P0 | planned | Nova | Implement login flow UX, engagement list, engagement detail dashboard, and status/blocker panels wired to real APIs. |
| T026 | Build intake screen with upload flow | P0 | planned | Nova | Implement chat-like intake page, extracted field panel, missing info checklist, upload UI, and job/status feedback. |
| T027 | Set up frontend data layer and form patterns | P1 | planned | Nova | Establish React Query, Zustand UI stores, React Hook Form + Zod integration, shared error handling, and route guards. |
| T028 | Provision shared dev/staging services and secrets baseline | P0 | planned | Stratos | Create usable dev/staging resources, secrets bootstrap, app/worker service definitions, and environment-specific config wiring for builders and QA. |
| T029 | Extend CI/CD to include migrations and image build | P0 | planned | Stratos | Add Prisma validation, Next.js production build, worker build, container push, and dev/staging deploy jobs with environment protections. |
| T030 | Add observability baseline and smoke checks | P1 | planned | Stratos | Configure structured logs, Sentry/CloudWatch baseline hooks, health endpoints, and post-deploy smoke test flow for dev/staging. |
| T031 | Sprint 2 code review gate | P0 | planned | Warden | Review auth, schema, API contracts, frontend carryover from prototype, and infra pipeline quality before sprint closure. |
| T032 | Sprint 2 functional QA gate | P0 | planned | Sentinel | Test login, route protection, engagement CRUD, intake session creation, file upload, and staging smoke paths. |

**Acceptance Criteria**
- [ ] Production-shaped Next.js monolith and worker scaffold are committed.
- [ ] Google SSO and RBAC work for authorized Webknot users.
- [ ] Engagement and intake workflows are functional end to end in staging.
- [ ] CI/CD builds, validates migrations, and deploys to dev/staging.
- [ ] Observability and smoke checks exist for core paths.
- [ ] Warden review gate passes.
- [ ] Sentinel QA gate passes.

---

## Sprint 3 — Artifact Workspace, Approvals, and AI Foundation
**Phase:** Development  
**Goal:** Deliver the core artifact lifecycle, approval engine, async job plumbing, and provider abstraction needed for proposal workflows.

| ID | Title | Priority | Status | Assignee Role | Description |
|----|-------|----------|--------|---------------|-------------|
| T033 | Implement artifact, version, and section data model | P0 | planned | Forge | Add remaining schema and services for artifacts, artifact versions, sections, comments, exports metadata, and section-stable versioning rules. |
| T034 | Implement approval gate and decision APIs | P0 | planned | Forge | Build approval gate creation, assignment, decision capture, override, invalidation hooks, and inbox endpoints per LLD. |
| T035 | Implement audit trail and diff services | P0 | planned | Forge | Add audit event persistence, section-level diff generation, version comparison APIs, and change-reason recording. |
| T036 | Implement pg-boss job infrastructure and processors | P0 | planned | Forge | Stand up job queues, job persistence patterns, retry behavior, and processor scaffolds for generation, revision, scoring, reminders, and exports. |
| T037 | Build artifact workspace and version history UI | P0 | planned | Nova | Implement artifact workspace page, section navigator, version selector, comment thread UI, and version history sidebar using real APIs. |
| T038 | Build diff viewer and approval inbox UI | P0 | planned | Nova | Implement side-by-side diff view, reviewer inbox, focused review screen, and gate status interactions without changing approved visual language. |
| T039 | Implement job status and workflow feedback UX | P1 | planned | Nova | Add visible async job states, retry surfaces, audit timeline cues, and blocker banners across engagement and artifact pages. |
| T040 | Build LLM provider registry and prompt scaffolding | P0 | planned | Sage | Implement provider abstraction, prompt template service, response normalization contracts, safety redaction hooks, and config-driven provider selection foundation. |
| T041 | Implement artifact generation and targeted revision service | P0 | planned | Sage | Build first-pass generation/revision orchestration that creates canonical artifact JSON from context and section-scoped feedback with schema validation and one repair pass max. |
| T042 | Harden worker/runtime deployment path | P1 | planned | Stratos | Separate web and worker deployment flow, configure queue processing runtime, and ensure staging supports async jobs safely and observably. |
| T043 | Sprint 3 code review gate | P0 | planned | Warden | Review artifact lifecycle integrity, approval logic, diff correctness, async job safety, and Sage abstraction quality. |
| T044 | Sprint 3 functional QA gate | P0 | planned | Sentinel | Test artifact creation, revision loop, approval inbox, decision flow, diff visibility, and job retry/error states in staging. |

**Acceptance Criteria**
- [ ] Artifact workspace supports versions, comments, and section-aware history.
- [ ] Approval gates and reviewer decisions are fully functional.
- [ ] Audit events and version diffs are visible and traceable.
- [ ] Async job infrastructure is running in staging.
- [ ] LLM provider abstraction supports at least the initial configured providers through a common interface.
- [ ] Warden review gate passes.
- [ ] Sentinel QA gate passes.

---

## Sprint 4 — Stage Workflows, Compliance Scoring, and Integrations
**Phase:** Development  
**Goal:** Complete the business-critical presales flows for proposal, defense, and SOW with scoring, notifications, and external adapters.

| ID | Title | Priority | Status | Assignee Role | Description |
|----|-------|----------|--------|---------------|-------------|
| T045 | Implement MeetMinds++ normalization adapter | P0 | planned | Forge | Build transcript fetch/import endpoints, normalization persistence, error handling, and stage 2 context enrichment integration using adapter boundaries. |
| T046 | Implement pricing tool adapter and proposal assembly flow | P0 | planned | Forge | Build pricing adapter wrapper, proposal composition services, and stage 3 gate sequencing with pricing data injection. |
| T047 | Implement defense and SOW workflow domain logic | P0 | planned | Forge | Build approved-context carry-forward, Sales Head defense approval flow, dual AM/DM SOW approval flow, and approval invalidation rules for post-approval edits. |
| T048 | Implement notifications and reminder engine | P1 | planned | Forge | Add email/in-app notifications for approval requests, reminders, invalidations, job failures, and artifact-ready events. |
| T049 | Build full artifact and gate management UX | P0 | planned | Nova | Implement stage-specific artifact actions, gate status board, approval request flows, reviewer context views, and stage transition UX for proposal/defense/SOW. |
| T050 | Build SOW walkthrough and admin config UI | P1 | planned | Nova | Implement section-by-section SOW review experience plus admin pages for templates, feature flags, and integration/provider metadata visibility. |
| T051 | Implement export request and result UX | P1 | planned | Nova | Add PPTX/DOCX/XLSX export initiation, progress states, download access, and export history presentation in artifact workspace. |
| T052 | Implement multi-provider compliance scoring pipeline | P0 | planned | Sage | Build requirement extraction, rubric normalization, fan-out scoring across configured providers, consensus reducer, variance handling, and scoring persistence. |
| T053 | Build compliance insights and recommendation surfaces | P0 | planned | Sage | Expose per-section scoring, uncertainty flags, evidence refs, and targeted improvement suggestions to artifact workflows and gate readiness logic. |
| T054 | Complete document packaging and mail delivery runtime | P0 | planned | Stratos | Ensure staging supports export jobs, SES/mail configuration, secrets wiring, template asset storage, and stable execution for packaging and reminders. |
| T055 | Add staging hardening and release candidate pipeline | P1 | planned | Stratos | Add protected staging promotions, release-candidate tagging, backup/restore check for DB, and deployment rollback playbook for the next sprint. |
| T056 | Sprint 4 code review gate | P0 | planned | Warden | Review integration resilience, approval invalidation correctness, scoring trustworthiness, export security, and notification reliability. |
| T057 | Sprint 4 functional QA gate | P0 | planned | Sentinel | Test end-to-end stage flows for proposal, defense, SOW, compliance scoring variance handling, notifications, and export generation in staging. |

**Acceptance Criteria**
- [ ] MeetMinds++ and pricing adapters work through internal abstraction layers.
- [ ] Proposal, defense, and SOW flows function with proper approval gates.
- [ ] Multi-provider compliance scoring runs and surfaces consensus plus variance warnings.
- [ ] Notifications, reminders, and exports work in staging.
- [ ] Release candidate deployment path is ready for final hardening.
- [ ] Warden review gate passes.
- [ ] Sentinel QA gate passes.

---

## Sprint 5 — Final QA, Hardening, and Deployment
**Phase:** QA & Deployment  
**Goal:** Harden the system, complete regression and security validation, and deploy a production-ready internal release.

| ID | Title | Priority | Status | Assignee Role | Description |
|----|-------|----------|--------|---------------|-------------|
| T058 | Harden production infrastructure and network posture | P0 | planned | Stratos | Finalize ECS services, RDS production config, bucket policies, IAM roles, TLS, private networking, secrets rotation setup, and environment parity checks. |
| T059 | Configure monitoring, alerting, and runbooks | P0 | planned | Stratos | Finalize CloudWatch/Sentry dashboards, alert thresholds, uptime checks, queue/job alarms, and runbooks for critical failure scenarios. |
| T060 | Execute performance optimization and frontend production polish | P1 | planned | Nova | Run Lighthouse/bundle analysis, optimize rendering hotspots, tighten loading states, and remove prototype leftovers or UX rough edges. |
| T061 | Close backend reliability and recovery gaps | P0 | planned | Forge | Address final reliability issues, idempotency gaps, migration safety checks, retry edge cases, and production-readiness fixes found during pre-release testing. |
| T062 | Calibrate scoring quality and provider failover behavior | P1 | planned | Sage | Tune scoring thresholds, validate provider fallback behavior, reduce noisy recommendations, and document scoring limitations for launch. |
| T063 | Execute final security and architecture review | P0 | planned | Warden | Perform final code/security review covering auth, RBAC, approval integrity, secret handling, upload/export safety, rate limiting, and deployment posture. |
| T064 | Execute full regression and cross-browser QA | P0 | planned | Sentinel | Run complete regression across all user stories, stages, approval types, exports, and core browsers on staging. |
| T065 | Execute production smoke test and release sign-off QA | P0 | planned | Sentinel | Validate production deployment with smoke scenarios, rollback readiness, notification sanity, and artifact export sanity after release. |
| T066 | Deploy release candidate to production | P0 | planned | Stratos | Execute approved production deployment, migration runbook, post-deploy verification, and controlled release sign-off process. |
| T067 | Sprint 5 release review gate | P0 | planned | Warden | Confirm release-critical issues are closed and issue final REVIEW_PASS for production go-live. |
| T068 | Sprint 5 final QA gate | P0 | planned | Sentinel | Confirm final QA_PASS after staging regression and production smoke results meet launch quality bar. |

**Acceptance Criteria**
- [ ] Production infrastructure is hardened and documented.
- [ ] Monitoring, alerting, and runbooks are live.
- [ ] Performance, reliability, and scoring calibration issues are resolved to launch quality.
- [ ] Full regression, security review, and production smoke tests pass.
- [ ] Production deployment completes successfully.
- [ ] Warden review gate passes.
- [ ] Sentinel QA gate passes.

---

## Key Sequencing Notes
- Sprint 1 is intentionally limited to Pixel design/prototype work plus Stratos environment setup, per process gate.
- Sprint 2 converts the approved prototype into the working authenticated foundation before higher-order workflow logic begins.
- Sprint 3 establishes artifact lifecycle, approvals, diffing, and async job infrastructure before stage-specific proposal logic.
- Sprint 4 layers in the risky business logic: integrations, proposal/defense/SOW gates, scoring, notifications, and packaging.
- Sprint 5 is reserved for hardening, full QA, and controlled deployment rather than mixing unfinished feature work with release tasks.

## Key Risks to Track
- MeetMinds++ and Pricing Tool adapter maturity may create schedule pressure in Sprint 4.
- Output quality of PPTX/DOCX exports depends on template readiness and packaging fidelity.
- Multi-provider compliance scoring may need threshold tuning to avoid noisy or low-trust results.
- Approval invalidation rules are business-sensitive and need careful QA across proposal, defense, and SOW flows.
- Google Workspace role mapping and production IAM/secrets policies must be confirmed before final deployment.