# LLD.md — Presales Orchestrator Agent

## 1. Low-Level Design Goals
This LLD translates the approved spec into an implementation-ready design for Forge, Nova, Sage, and Stratos.

### Ground rules
- **Modular monolith** in one codebase and one deployable app family.
- **PostgreSQL** is the primary source for relational state and structured JSON artifacts.
- **Structured JSON artifacts are canonical**; PPTX/DOCX/XLSX are generated from them at packaging stage only.
- **Long-running work is async** using a DB-backed job queue.
- **Every AI and integration dependency uses an adapter interface** so providers can be swapped.

---

## 2. Domain Modules

| Module | Responsibility |
|---|---|
| auth | SSO, sessions, RBAC, role mapping |
| users | user profile, role assignment, preferences |
| engagements | engagement lifecycle, stage state, intake context, blockers |
| artifacts | artifact drafts, versions, sections, packaging/export |
| approvals | gate definitions, assignments, reminders, decisions, invalidation |
| scoring | compliance rubric execution, provider outputs, consensus summary |
| integrations | MeetMinds++, pricing tool, email, document generators |
| jobs | background execution, retries, schedules, logs |
| audit | audit trail, diffs, change reasons |
| admin | templates, stage configs, feature flags, provider configs |

---

## 3. Database Schema

Notes:
- Types are PostgreSQL-oriented.
- `id` columns use `uuid`.
- All tables include `created_at timestamptz not null default now()` and `updated_at timestamptz not null default now()` unless noted.
- Use `jsonb` for canonical artifact payloads, extraction results, scoring details, and provider metadata.

### 3.1 Enums

| Enum | Values |
|---|---|
| user_role | `am`, `dm`, `reviewer`, `sales_head`, `admin` |
| engagement_stage | `stage_1_first_meeting`, `stage_2_post_discovery`, `stage_3_proposal`, `stage_4_defense`, `stage_5_sow` |
| engagement_status | `active`, `blocked`, `awaiting_review`, `approved`, `archived` |
| collateral_type | `first_meeting_deck`, `post_discovery_deck`, `technical_proposal`, `proposal_defense_deck`, `sow`, `commercial_estimation`, `case_study_document`, `marketing_collateral` |
| artifact_status | `draft`, `in_review`, `approved`, `superseded`, `rejected`, `packaged` |
| version_change_type | `initial`, `regeneration`, `targeted_revision`, `approval_fix`, `manual_edit`, `system_carry_forward` |
| gate_type | `storyline_structure`, `technical_solution`, `pricing_estimates`, `defense_approval`, `sow_dual_approval` |
| approval_status | `pending`, `approved`, `approved_with_feedback`, `rejected`, `cancelled`, `invalidated` |
| job_type | `intake_extraction`, `research_enrichment`, `transcript_normalization`, `artifact_generation`, `targeted_revision`, `compliance_scoring`, `approval_reminder`, `document_packaging`, `integration_sync` |
| job_status | `queued`, `running`, `succeeded`, `failed`, `retry_scheduled`, `cancelled` |
| integration_name | `meetminds`, `pricing_tool`, `email`, `docgen`, `llm` |
| integration_status | `active`, `degraded`, `disabled` |
| notification_type | `approval_request`, `approval_reminder`, `approval_invalidated`, `job_failed`, `artifact_ready`, `comment_added` |
| export_format | `pptx`, `docx`, `xlsx`, `pdf`, `json` |
| actor_type | `user`, `system`, `job` |

### 3.2 Tables

#### users
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| email | citext | unique not null |
| full_name | text | not null |
| role | user_role | not null |
| is_active | boolean | default true |
| google_subject | text | unique |
| preferences | jsonb | default '{}'::jsonb |
| last_login_at | timestamptz | nullable |

Indexes:
- unique `(email)`
- unique `(google_subject)`
- btree `(role, is_active)`

#### engagements
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| engagement_code | text | unique not null, e.g. `PO-2026-0042` |
| client_name | text | not null |
| client_domain | text | nullable |
| industry | text | nullable |
| opportunity_title | text | not null |
| opportunity_summary | text | nullable |
| current_stage | engagement_stage | not null |
| status | engagement_status | not null default 'active' |
| owner_user_id | uuid | fk -> users.id not null |
| delivery_manager_user_id | uuid | fk -> users.id nullable |
| source_context_json | jsonb | not null default '{}'::jsonb |
| approved_context_snapshot | jsonb | not null default '{}'::jsonb |
| blocker_summary | text | nullable |
| last_activity_at | timestamptz | not null default now() |
| archived_at | timestamptz | nullable |

Indexes:
- unique `(engagement_code)`
- btree `(owner_user_id, status)`
- btree `(current_stage, status)`
- gin `(source_context_json)`
- btree `(last_activity_at desc)`

#### engagement_members
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| engagement_id | uuid | fk -> engagements.id not null |
| user_id | uuid | fk -> users.id not null |
| role_on_engagement | user_role | not null |
| is_primary | boolean | default false |

Indexes / constraints:
- unique `(engagement_id, user_id, role_on_engagement)`
- btree `(user_id, engagement_id)`

#### intake_sessions
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| engagement_id | uuid | fk -> engagements.id not null |
| initiated_by_user_id | uuid | fk -> users.id not null |
| collateral_type | collateral_type | not null |
| requested_output_format | export_format | nullable |
| raw_conversation_json | jsonb | not null |
| extracted_fields_json | jsonb | not null default '{}'::jsonb |
| missing_fields_json | jsonb | not null default '[]'::jsonb |
| status | text | not null default 'open' |
| completed_at | timestamptz | nullable |

Indexes:
- btree `(engagement_id, created_at desc)`
- gin `(extracted_fields_json)`

#### uploaded_files
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| engagement_id | uuid | fk -> engagements.id not null |
| intake_session_id | uuid | fk -> intake_sessions.id nullable |
| uploaded_by_user_id | uuid | fk -> users.id not null |
| file_name | text | not null |
| content_type | text | not null |
| byte_size | bigint | not null |
| storage_key | text | unique not null |
| sha256 | text | not null |
| source_label | text | nullable |
| metadata_json | jsonb | not null default '{}'::jsonb |

Indexes:
- unique `(storage_key)`
- btree `(engagement_id, created_at desc)`
- btree `(sha256)`

#### transcript_sources
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| engagement_id | uuid | fk -> engagements.id not null |
| provider_name | text | not null default 'meetminds' |
| external_reference | text | not null |
| fetch_status | text | not null default 'pending' |
| raw_payload_json | jsonb | nullable |
| normalized_payload_json | jsonb | nullable |
| fetched_at | timestamptz | nullable |
| normalized_at | timestamptz | nullable |
| error_json | jsonb | nullable |

Indexes:
- unique `(provider_name, external_reference)`
- btree `(engagement_id, fetch_status)`

#### artifacts
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| engagement_id | uuid | fk -> engagements.id not null |
| collateral_type | collateral_type | not null |
| stage | engagement_stage | not null |
| current_version_id | uuid | nullable, fk -> artifact_versions.id |
| title | text | not null |
| status | artifact_status | not null default 'draft' |
| source_snapshot_json | jsonb | not null default '{}'::jsonb |
| latest_render_summary_json | jsonb | not null default '{}'::jsonb |
| approved_version_id | uuid | nullable, fk -> artifact_versions.id |
| is_locked_for_review | boolean | default false |

Indexes:
- btree `(engagement_id, stage, collateral_type)`
- btree `(status, updated_at desc)`

#### artifact_versions
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| artifact_id | uuid | fk -> artifacts.id not null |
| version_number | integer | not null |
| status | artifact_status | not null default 'draft' |
| change_type | version_change_type | not null |
| created_by_actor_type | actor_type | not null |
| created_by_user_id | uuid | fk -> users.id nullable |
| created_by_job_id | uuid | fk -> jobs.id nullable |
| change_reason | text | nullable |
| canonical_json | jsonb | not null |
| derived_plaintext | text | nullable |
| section_index_json | jsonb | not null default '[]'::jsonb |
| parent_version_id | uuid | fk -> artifact_versions.id nullable |
| diff_from_parent_json | jsonb | nullable |
| approved_at | timestamptz | nullable |

Indexes / constraints:
- unique `(artifact_id, version_number)`
- btree `(artifact_id, created_at desc)`
- gin `(canonical_json)`
- gin `(section_index_json)`

#### artifact_sections
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| artifact_version_id | uuid | fk -> artifact_versions.id not null |
| section_key | text | not null |
| section_label | text | not null |
| section_order | integer | not null |
| content_json | jsonb | not null |
| plain_text | text | nullable |
| source_refs_json | jsonb | not null default '[]'::jsonb |
| is_ai_generated | boolean | default true |

Indexes / constraints:
- unique `(artifact_version_id, section_key)`
- btree `(artifact_version_id, section_order)`
- gin `(content_json)`

#### artifact_comments
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| artifact_version_id | uuid | fk -> artifact_versions.id not null |
| artifact_section_id | uuid | fk -> artifact_sections.id nullable |
| author_user_id | uuid | fk -> users.id not null |
| comment_text | text | not null |
| comment_type | text | not null default 'general' |
| status | text | not null default 'open' |
| resolved_by_user_id | uuid | fk -> users.id nullable |
| resolved_at | timestamptz | nullable |

Indexes:
- btree `(artifact_version_id, created_at desc)`
- btree `(artifact_section_id, status)`

#### approval_gates
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| engagement_id | uuid | fk -> engagements.id not null |
| artifact_id | uuid | fk -> artifacts.id not null |
| artifact_version_id | uuid | fk -> artifact_versions.id not null |
| gate_type | gate_type | not null |
| sequence_no | integer | not null |
| minimum_approvals | integer | not null default 1 |
| status | approval_status | not null default 'pending' |
| opened_at | timestamptz | nullable |
| closed_at | timestamptz | nullable |
| invalidated_by_version_id | uuid | fk -> artifact_versions.id nullable |
| override_by_user_id | uuid | fk -> users.id nullable |
| override_reason | text | nullable |
| metadata_json | jsonb | not null default '{}'::jsonb |

Indexes:
- btree `(engagement_id, status)`
- unique `(artifact_version_id, gate_type)`
- btree `(artifact_id, sequence_no)`

#### approval_assignments
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| approval_gate_id | uuid | fk -> approval_gates.id not null |
| assigned_user_id | uuid | fk -> users.id not null |
| alternate_user_id | uuid | fk -> users.id nullable |
| assignment_order | integer | not null default 1 |
| due_at | timestamptz | nullable |
| reminder_count | integer | not null default 0 |
| last_reminded_at | timestamptz | nullable |

Indexes / constraints:
- unique `(approval_gate_id, assigned_user_id)`
- btree `(assigned_user_id, due_at)`

#### approval_decisions
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| approval_gate_id | uuid | fk -> approval_gates.id not null |
| assignment_id | uuid | fk -> approval_assignments.id not null |
| decided_by_user_id | uuid | fk -> users.id not null |
| status | approval_status | not null |
| feedback_text | text | nullable |
| decision_payload_json | jsonb | not null default '{}'::jsonb |
| decided_at | timestamptz | not null default now() |

Indexes:
- btree `(approval_gate_id, decided_at desc)`
- btree `(decided_by_user_id, decided_at desc)`

#### compliance_runs
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| engagement_id | uuid | fk -> engagements.id not null |
| artifact_version_id | uuid | fk -> artifact_versions.id not null |
| rubric_version | text | not null |
| source_requirement_json | jsonb | not null |
| overall_score | numeric(5,2) | nullable |
| variance_score | numeric(5,2) | nullable |
| uncertainty_level | text | nullable |
| consensus_summary_json | jsonb | not null default '{}'::jsonb |
| status | job_status | not null default 'queued' |
| completed_at | timestamptz | nullable |

Indexes:
- btree `(artifact_version_id, created_at desc)`
- btree `(engagement_id, created_at desc)`

#### compliance_provider_results
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| compliance_run_id | uuid | fk -> compliance_runs.id not null |
| provider_key | text | not null |
| model_name | text | not null |
| score | numeric(5,2) | nullable |
| status | job_status | not null |
| result_json | jsonb | not null default '{}'::jsonb |
| token_usage_json | jsonb | not null default '{}'::jsonb |
| latency_ms | integer | nullable |
| error_json | jsonb | nullable |

Indexes / constraints:
- unique `(compliance_run_id, provider_key, model_name)`
- btree `(provider_key, created_at desc)`

#### jobs
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| job_type | job_type | not null |
| status | job_status | not null default 'queued' |
| priority | integer | not null default 50 |
| idempotency_key | text | nullable |
| queue_name | text | not null |
| payload_json | jsonb | not null |
| result_json | jsonb | nullable |
| error_json | jsonb | nullable |
| engagement_id | uuid | fk -> engagements.id nullable |
| artifact_id | uuid | fk -> artifacts.id nullable |
| artifact_version_id | uuid | fk -> artifact_versions.id nullable |
| run_after | timestamptz | nullable |
| started_at | timestamptz | nullable |
| finished_at | timestamptz | nullable |
| attempt_count | integer | not null default 0 |
| max_attempts | integer | not null default 3 |

Indexes:
- unique `(idempotency_key)` where idempotency_key is not null
- btree `(status, queue_name, priority desc, created_at asc)`
- btree `(engagement_id, created_at desc)`
- btree `(run_after)`

#### job_logs
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| job_id | uuid | fk -> jobs.id not null |
| level | text | not null |
| message | text | not null |
| metadata_json | jsonb | not null default '{}'::jsonb |
| logged_at | timestamptz | not null default now() |

Indexes:
- btree `(job_id, logged_at asc)`

#### integration_connections
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| integration_name | integration_name | not null |
| key | text | not null |
| status | integration_status | not null default 'active' |
| config_json | jsonb | not null default '{}'::jsonb |
| healthcheck_json | jsonb | not null default '{}'::jsonb |
| last_checked_at | timestamptz | nullable |

Indexes / constraints:
- unique `(integration_name, key)`

#### artifact_exports
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| artifact_version_id | uuid | fk -> artifact_versions.id not null |
| export_format | export_format | not null |
| export_status | job_status | not null default 'queued' |
| requested_by_user_id | uuid | fk -> users.id not null |
| storage_key | text | nullable |
| file_size | bigint | nullable |
| checksum | text | nullable |
| template_key | text | nullable |
| metadata_json | jsonb | not null default '{}'::jsonb |
| completed_at | timestamptz | nullable |

Indexes:
- btree `(artifact_version_id, export_format, created_at desc)`

#### notifications
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| user_id | uuid | fk -> users.id not null |
| engagement_id | uuid | fk -> engagements.id nullable |
| artifact_id | uuid | fk -> artifacts.id nullable |
| type | notification_type | not null |
| subject | text | not null |
| body_text | text | not null |
| channel | text | not null default 'email' |
| status | text | not null default 'pending' |
| sent_at | timestamptz | nullable |
| read_at | timestamptz | nullable |
| metadata_json | jsonb | not null default '{}'::jsonb |

Indexes:
- btree `(user_id, status, created_at desc)`
- btree `(engagement_id, created_at desc)`

#### audit_events
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| engagement_id | uuid | fk -> engagements.id nullable |
| artifact_id | uuid | fk -> artifacts.id nullable |
| artifact_version_id | uuid | fk -> artifact_versions.id nullable |
| actor_type | actor_type | not null |
| actor_user_id | uuid | fk -> users.id nullable |
| actor_job_id | uuid | fk -> jobs.id nullable |
| event_type | text | not null |
| event_summary | text | not null |
| event_payload_json | jsonb | not null default '{}'::jsonb |
| occurred_at | timestamptz | not null default now() |

Indexes:
- btree `(engagement_id, occurred_at desc)`
- btree `(artifact_id, occurred_at desc)`
- btree `(event_type, occurred_at desc)`
- gin `(event_payload_json)`

#### templates
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| collateral_type | collateral_type | not null |
| name | text | not null |
| version | text | not null |
| is_active | boolean | default true |
| schema_json | jsonb | not null |
| template_storage_key | text | nullable |
| metadata_json | jsonb | not null default '{}'::jsonb |

Indexes / constraints:
- unique `(collateral_type, name, version)`
- btree `(collateral_type, is_active)`

#### feature_flags
| Column | Type | Constraints / Notes |
|---|---|---|
| id | uuid | pk |
| key | text | unique not null |
| description | text | nullable |
| enabled | boolean | not null default false |
| rules_json | jsonb | not null default '{}'::jsonb |

### 3.3 Relationship summary
- One `engagement` has many `artifacts`, `uploaded_files`, `intake_sessions`, `approval_gates`, `jobs`, `audit_events`.
- One `artifact` has many `artifact_versions`; one current version and optional approved version.
- One `artifact_version` has many `artifact_sections`, `artifact_comments`, `artifact_exports`, and may trigger one or more `compliance_runs`.
- One `approval_gate` has many `approval_assignments` and `approval_decisions`.
- One `job` has many `job_logs`.

---

## 4. Canonical Artifact JSON Shape

Each artifact version stores `canonical_json` in a stable schema.

```json
{
  "artifactId": "uuid",
  "collateralType": "technical_proposal",
  "stage": "stage_3_proposal",
  "title": "Acme Technical Proposal",
  "templateKey": "proposal-v1",
  "contextSnapshot": {
    "engagement": {},
    "client": {},
    "requirements": [],
    "transcriptSummary": {},
    "pricingInputs": {}
  },
  "sections": [
    {
      "sectionKey": "executive_summary",
      "label": "Executive Summary",
      "order": 1,
      "content": {
        "blocks": []
      },
      "status": "draft",
      "sourceRefs": [
        { "type": "requirement", "id": "RFP-12" }
      ]
    }
  ],
  "packagingHints": {
    "preferredFormat": "docx",
    "brandTheme": "webknot-default"
  },
  "meta": {
    "schemaVersion": "1.0",
    "generatedAt": "ISO-8601"
  }
}
```

Rules:
- Section keys must be stable across versions.
- Diffing happens section-by-section, then block-by-block inside section content.
- Human-readable files are derived from this JSON plus the selected template.

---

## 5. API Specification

Conventions:
- Base path: `/api/v1`
- Auth: session cookie via Google SSO.
- All write endpoints validate with Zod.
- Error shape:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Missing required field: clientName",
    "details": {}
  }
}
```

### 5.1 Auth

#### `GET /api/v1/auth/session`
- Auth: required
- Response `200`
```json
{
  "user": {
    "id": "uuid",
    "email": "am@webknot.com",
    "fullName": "A Manager",
    "role": "am"
  }
}
```

#### `POST /api/v1/auth/logout`
- Auth: required
- Response `204`

### 5.2 Engagements

#### `GET /api/v1/engagements`
- Query: `stage`, `status`, `search`, `page`, `pageSize`
- Response `200`
```json
{
  "items": [
    {
      "id": "uuid",
      "engagementCode": "PO-2026-0042",
      "clientName": "Acme",
      "opportunityTitle": "CRM Modernization",
      "currentStage": "stage_3_proposal",
      "status": "awaiting_review",
      "blockerSummary": "Waiting on pricing approval",
      "lastActivityAt": "ISO"
    }
  ],
  "pagination": { "page": 1, "pageSize": 20, "total": 37 }
}
```

#### `POST /api/v1/engagements`
- Auth: `am`, `admin`
- Request
```json
{
  "clientName": "Acme",
  "industry": "Fintech",
  "opportunityTitle": "Payments Platform",
  "currentStage": "stage_1_first_meeting",
  "ownerUserId": "uuid",
  "deliveryManagerUserId": "uuid",
  "sourceContext": {}
}
```
- Response `201` → full engagement object
- Errors: `VALIDATION_ERROR`, `FORBIDDEN`

#### `GET /api/v1/engagements/:engagementId`
- Auth: engagement member/admin
- Response includes overview, members, blockers, active artifacts, open gates

#### `PATCH /api/v1/engagements/:engagementId`
- Auth: owner/admin
- Patchable fields: `industry`, `opportunityTitle`, `opportunitySummary`, `status`, `blockerSummary`, `deliveryManagerUserId`
- Response `200`

#### `POST /api/v1/engagements/:engagementId/stage-transition`
- Auth: owner/admin
- Request
```json
{
  "targetStage": "stage_4_defense",
  "reason": "Proposal approved at Gate 3"
}
```
- Response `200`
```json
{
  "engagementId": "uuid",
  "previousStage": "stage_3_proposal",
  "currentStage": "stage_4_defense",
  "carriedForwardContext": {}
}
```
- Errors: `STAGE_TRANSITION_BLOCKED`, `FORBIDDEN`

### 5.3 Intake and context capture

#### `POST /api/v1/engagements/:engagementId/intake-sessions`
- Auth: owner/member/admin
- Request
```json
{
  "collateralType": "technical_proposal",
  "requestedOutputFormat": "docx",
  "messages": [
    { "role": "user", "content": "Need a proposal for Acme..." }
  ]
}
```
- Response `201`
```json
{
  "id": "uuid",
  "status": "open",
  "extractedFields": {},
  "missingFields": []
}
```
- Side effect: enqueue `intake_extraction`

#### `POST /api/v1/intake-sessions/:sessionId/messages`
- Adds follow-up conversation turns
- Response `200` with updated `extractedFields`, `missingFields`

#### `POST /api/v1/engagements/:engagementId/files`
- Multipart upload
- Auth: engagement member/admin
- Response `201`
```json
{
  "id": "uuid",
  "fileName": "RFP.pdf",
  "storageKey": "uploads/...",
  "byteSize": 482392
}
```
- Errors: `UNSUPPORTED_FILE_TYPE`, `FILE_TOO_LARGE`

#### `POST /api/v1/engagements/:engagementId/transcripts/import`
- Auth: owner/member/admin
- Request
```json
{
  "provider": "meetminds",
  "externalReference": "MM-12345"
}
```
- Response `202`
```json
{ "jobId": "uuid", "status": "queued" }
```

### 5.4 Artifacts

#### `GET /api/v1/engagements/:engagementId/artifacts`
- Query: `stage`, `collateralType`
- Response: list of artifacts with current version metadata

#### `POST /api/v1/engagements/:engagementId/artifacts`
- Auth: owner/member/admin
- Request
```json
{
  "collateralType": "technical_proposal",
  "title": "Acme Proposal",
  "templateKey": "proposal-v1"
}
```
- Response `201`
- Side effect: optionally enqueue `artifact_generation`

#### `GET /api/v1/artifacts/:artifactId`
- Response includes current version summary, gate status, export history

#### `GET /api/v1/artifacts/:artifactId/versions`
- Query: `page`, `pageSize`
- Response includes version metadata and change reason list

#### `GET /api/v1/artifact-versions/:versionId`
- Response `200`
```json
{
  "id": "uuid",
  "artifactId": "uuid",
  "versionNumber": 3,
  "status": "draft",
  "canonicalJson": {},
  "sections": [],
  "diffFromParent": {}
}
```

#### `POST /api/v1/artifacts/:artifactId/generate`
- Auth: owner/member/admin
- Request
```json
{
  "mode": "full",
  "instructions": "Emphasize delivery governance",
  "contextOverrides": {}
}
```
- Response `202` `{ "jobId": "uuid", "status": "queued" }`

#### `POST /api/v1/artifacts/:artifactId/revise`
- Auth: owner/member/admin
- Request
```json
{
  "targetVersionId": "uuid",
  "targetSectionKeys": ["technical_architecture", "delivery_plan"],
  "revisionPrompt": "Reduce jargon and add rollout phases"
}
```
- Response `202`
- Side effect: enqueue `targeted_revision`

#### `POST /api/v1/artifact-versions/:versionId/comments`
- Auth: engagement member/admin/reviewer if assigned
- Request
```json
{
  "artifactSectionId": "uuid",
  "commentText": "Need stronger risk mitigation language",
  "commentType": "revision_request"
}
```
- Response `201`

#### `GET /api/v1/artifact-versions/:versionId/diff/:compareToVersionId`
- Response `200`
```json
{
  "summary": {
    "sectionsAdded": 1,
    "sectionsRemoved": 0,
    "sectionsChanged": 3
  },
  "diff": {}
}
```

### 5.5 Approvals and gates

#### `POST /api/v1/artifact-versions/:versionId/gates/open`
- Auth: owner/admin
- Request
```json
{
  "gateType": "technical_solution",
  "minimumApprovals": 2,
  "assignments": [
    { "assignedUserId": "uuid", "alternateUserId": "uuid", "dueAt": "ISO" }
  ]
}
```
- Response `201`

#### `GET /api/v1/approvals/inbox`
- Auth: any logged-in user
- Query: `status`, `page`
- Response: assignments requiring action

#### `GET /api/v1/approval-gates/:gateId`
- Response includes gate details, artifact metadata, assignments, current decisions

#### `POST /api/v1/approval-gates/:gateId/decisions`
- Auth: assigned reviewer / alternate / admin
- Request
```json
{
  "status": "approved_with_feedback",
  "feedbackText": "Approved, but pricing assumptions should be called out in presenter notes",
  "decisionPayload": {}
}
```
- Response `201`
- Errors: `NOT_ASSIGNED_REVIEWER`, `GATE_ALREADY_CLOSED`

#### `POST /api/v1/approval-gates/:gateId/override`
- Auth: owner/admin
- Request
```json
{
  "reason": "Reviewer unavailable; manual override approved by leadership"
}
```
- Response `200`
- Always emits audit event

### 5.6 Compliance scoring

#### `POST /api/v1/artifact-versions/:versionId/compliance-runs`
- Auth: owner/member/admin
- Request
```json
{
  "rubricVersion": "proposal-rfp-v1",
  "requirementSource": {
    "type": "uploaded_file",
    "id": "uuid"
  }
}
```
- Response `202` `{ "runId": "uuid", "status": "queued" }`

#### `GET /api/v1/compliance-runs/:runId`
- Response `200`
```json
{
  "id": "uuid",
  "status": "succeeded",
  "overallScore": 84.5,
  "varianceScore": 11.2,
  "uncertaintyLevel": "medium",
  "consensusSummary": {},
  "providerResults": []
}
```

### 5.7 Packaging / exports

#### `POST /api/v1/artifact-versions/:versionId/exports`
- Auth: engagement member/admin/reviewer if assigned
- Request
```json
{
  "format": "pptx",
  "templateKey": "proposal-v1"
}
```
- Response `202` `{ "exportId": "uuid", "status": "queued" }`

#### `GET /api/v1/exports/:exportId`
- Response `200`
```json
{
  "id": "uuid",
  "exportStatus": "succeeded",
  "downloadUrl": "signed-url",
  "format": "pptx"
}
```

### 5.8 Jobs and operational visibility

#### `GET /api/v1/jobs/:jobId`
- Auth: engagement member/admin
- Response includes status, attempts, logs summary, error payload

#### `POST /api/v1/jobs/:jobId/retry`
- Auth: owner/admin
- Response `202`
- Errors: `JOB_NOT_RETRYABLE`

### 5.9 Admin

#### `GET /api/v1/admin/templates`
- Auth: admin

#### `POST /api/v1/admin/templates`
- Auth: admin
- Creates or updates template metadata/schema

#### `GET /api/v1/admin/feature-flags`
- Auth: admin

#### `PATCH /api/v1/admin/feature-flags/:key`
- Auth: admin

---

## 6. Frontend Route Structure and Component Tree

## 6.1 Routes

| Route | Purpose | Access |
|---|---|---|
| `/login` | SSO entry | public |
| `/` | dashboard redirect | authenticated |
| `/engagements` | engagement list | authenticated |
| `/engagements/new` | create engagement | am/admin |
| `/engagements/[id]` | engagement overview | member/admin |
| `/engagements/[id]/intake` | conversational intake | member/admin |
| `/engagements/[id]/artifacts/[artifactId]` | artifact workspace | member/admin |
| `/engagements/[id]/artifacts/[artifactId]/versions/[versionId]` | version detail | member/admin/assigned reviewer |
| `/engagements/[id]/artifacts/[artifactId]/compare/[base]/[target]` | diff view | member/admin/assigned reviewer |
| `/engagements/[id]/gates` | gate status board | member/admin |
| `/approvals` | personal approval inbox | authenticated |
| `/review/[gateId]` | reviewer-focused decision page | assigned reviewer/admin |
| `/defense-approvals` | Sales Head queue shortcut | sales_head/admin |
| `/sow/[artifactId]/walkthrough` | staged SOW review flow | am/dm/admin |
| `/admin` | admin home | admin |
| `/admin/templates` | template config | admin |
| `/admin/integrations` | provider status/config metadata | admin |

## 6.2 App shell component tree

```text
AppShell
├── AuthGuard
├── TopNav
│   ├── SearchBar
│   ├── GlobalStatusBadge
│   ├── NotificationMenu
│   └── UserMenu
├── SideNav
│   ├── DashboardLink
│   ├── EngagementsLink
│   ├── ApprovalsLink
│   └── AdminLink
└── PageContainer
```

## 6.3 Key page trees

### Engagement detail
```text
EngagementDetailPage
├── EngagementHeader
│   ├── StageBadge
│   ├── StatusBadge
│   ├── PrimaryActions
│   └── BlockerBanner
├── EngagementSummaryPanel
├── ContextSnapshotCard
├── ArtifactList
│   └── ArtifactCard[]
├── GateStatusPanel
├── ActivityTimeline
└── JobStatusDrawer
```

### Intake page
```text
IntakePage
├── IntakeChatPanel
│   ├── MessageList
│   ├── PromptComposer
│   └── SuggestedPromptChips
├── ExtractedFieldsPanel
├── MissingInfoChecklist
├── UploadsPanel
└── IntakeActionsBar
```

### Artifact workspace
```text
ArtifactWorkspacePage
├── ArtifactHeader
│   ├── VersionSelector
│   ├── GenerateButton
│   ├── ReviseButton
│   └── ExportMenu
├── SectionNavigator
├── SectionRenderer
│   └── SectionCard[]
│       ├── SectionToolbar
│       ├── ContentBlocks
│       ├── SourceRefs
│       └── CommentThread
├── ComplianceScorePanel
├── ApprovalGatePanel
└── VersionHistorySidebar
```

### Diff page
```text
ArtifactDiffPage
├── DiffSummaryHeader
├── SectionDiffNavigator
├── SideBySideDiffViewer
└── RenderedPreviewTabs
```

### Approvals inbox
```text
ApprovalsInboxPage
├── FilterBar
├── ApprovalAssignmentTable
└── ApprovalPreviewDrawer
```

---

## 7. State Management Approach

### Principles
- Prefer **server state on the server**.
- Use client state only for local UX interaction.
- Avoid a heavy global store for everything.

### Stack
- **React Query (TanStack Query):** server state fetching, caching, invalidation.
- **Zustand:** small client stores for workspace UI state such as active section, diff compare targets, draft local filters.
- **React Hook Form + Zod:** forms and validation.
- **URL state:** page filters, pagination, selected version IDs.

### Query domains
- engagements
- artifacts
- versions
- approvals
- jobs
- admin configs

### Zustand stores (initial)
- `artifactWorkspaceStore`
  - selectedSectionKey
  - compareVersionId
  - previewMode
- `notificationUiStore`
  - panel open/close
- `intakeUiStore`
  - local draft message buffer
  - upload progress map

---

## 8. Key Flows

## 8.1 Engagement creation
1. AM visits `/engagements/new`.
2. Creates base engagement record.
3. App redirects to intake page.
4. Intake conversation and files create/update `intake_sessions`, `uploaded_files`, and `engagements.source_context_json`.
5. Extraction job enriches missing fields.
6. User starts artifact generation from captured context.

## 8.2 Stage progression
1. User requests transition.
2. Backend validates prior stage conditions:
   - required approved artifact exists
   - required gates passed
   - no blocking invalidations unresolved
3. Snapshot approved context into `approved_context_snapshot`.
4. Create audit event.
5. Optionally seed next-stage artifact from approved prior-stage version.

## 8.3 Approval flow
1. Owner opens gate on specific artifact version.
2. Assignments are created.
3. Email + in-app notification sent.
4. Reviewers open focused review page.
5. Decision stored in `approval_decisions`.
6. Gate auto-closes when required approval conditions met or rejection occurs.
7. Audit event recorded.
8. If later version changes gated sections materially, gate becomes invalidated and notifications are sent.

## 8.4 Compliance scoring flow
1. User triggers compliance run on proposal/defense version.
2. Job builds normalized rubric + requirement set.
3. Parallel provider calls run through scoring adapters.
4. Each result stored independently.
5. Consensus reducer calculates:
   - overall score
   - per-section score
   - variance / disagreement
   - uncertainty flags
   - suggested improvements
6. Result displayed in artifact workspace.
7. Owner can revise target sections based on findings.

## 8.5 Document generation flow
1. User requests export.
2. Export job loads artifact canonical JSON + template metadata.
3. Packaging adapter generates target file.
4. File stored in S3.
5. Export record updated.
6. Signed URL returned to UI.

## 8.6 Targeted revision flow
1. User selects one or more sections and adds natural-language feedback.
2. System assembles section-scoped prompt using current version + source refs + feedback.
3. Only targeted sections regenerate.
4. New full artifact version is created with unchanged untouched sections copied forward.
5. Diff summary highlights changed sections only.
6. Prior approvals may be invalidated depending on affected section-to-gate mapping.

---

## 9. Async Job Model

### Queue design
Use **pg-boss** with named queues:
- `intake`
- `research`
- `generation`
- `revision`
- `scoring`
- `notifications`
- `exports`
- `integrations`

### Worker behavior
- Separate worker process/container from web app.
- Max attempts default 3, exponential backoff.
- Idempotency key required for externally visible operations.
- Log each meaningful step into `job_logs`.

### Job payload patterns
```json
{
  "engagementId": "uuid",
  "artifactId": "uuid",
  "artifactVersionId": "uuid",
  "requestedByUserId": "uuid",
  "params": {}
}
```

### Retry rules
- Retry: transient network/provider failures, rate limits, SES temporary issues.
- No automatic retry: validation failures, malformed templates, authorization failures.

### Scheduled jobs
- approval reminders
- integration health checks
- optional stale engagement nudges

---

## 10. Integration Contracts

## 10.1 MeetMinds++ adapter
Purpose: fetch meeting transcripts/notes and normalize them.

### Adapter interface
```ts
interface MeetMindsAdapter {
  fetchTranscript(reference: string): Promise<MeetMindsRawTranscript>;
  normalizeTranscript(raw: MeetMindsRawTranscript): Promise<NormalizedDiscoveryTranscript>;
}
```

### Normalized output contract
```json
{
  "meetingId": "MM-12345",
  "participants": [{ "name": "Jane", "role": "Client CTO" }],
  "summary": "...",
  "requirements": [],
  "painPoints": [],
  "timelineSignals": [],
  "budgetSignals": [],
  "decisions": [],
  "openQuestions": [],
  "rawSections": []
}
```

Decision: always pass fetched content through normalization layer, even if MeetMinds++ improves later.

## 10.2 Pricing tool adapter
Purpose: fetch estimates/BOM/pricing assumptions.

### Adapter interface
```ts
interface PricingToolAdapter {
  getEstimate(input: PricingRequest): Promise<PricingEstimateResult>;
}
```

### Request contract
```json
{
  "engagementId": "uuid",
  "scopeSummary": "...",
  "assumptions": [],
  "teamShape": [],
  "timelineWeeks": 12,
  "currency": "USD"
}
```

### Response contract
```json
{
  "estimateId": "ext-123",
  "lineItems": [],
  "totals": {
    "subtotal": 100000,
    "tax": 0,
    "grandTotal": 100000,
    "currency": "USD"
  },
  "assumptions": [],
  "warnings": []
}
```

Decision: build an internal adapter wrapper regardless of current API maturity so the rest of the app never depends directly on tool-specific payload quirks.

## 10.3 Multi-LLM scoring adapter
Purpose: run same rubric across multiple providers.

### Provider interface
```ts
interface ScoringProvider {
  key: string;
  scoreCompliance(input: ComplianceScoringInput): Promise<ComplianceProviderResult>;
}
```

### Common input
```json
{
  "artifact": {},
  "requirements": [],
  "rubric": {
    "criteria": []
  },
  "instructions": "Score strictly against explicit evidence"
}
```

### Common result
```json
{
  "providerKey": "openai",
  "model": "gpt-x",
  "overallScore": 82,
  "criterionScores": [],
  "strengths": [],
  "gaps": [],
  "uncertainAreas": [],
  "evidenceRefs": []
}
```

Recommended initial provider mix:
- OpenAI model
- Anthropic model
- Google model

Reason: enough diversity for variance detection without overcomplicating provider management.

## 10.4 Email adapter
Purpose: approval requests, reminders, invalidations, job failures.

### Interface
```ts
interface EmailAdapter {
  send(message: EmailMessage): Promise<EmailSendResult>;
}
```

Decision: use SES in production; local dev uses MailHog or logged preview emails.

## 10.5 Document generation adapter
Purpose: turn canonical JSON + template into PPTX/DOCX/XLSX.

### Interface
```ts
interface DocumentGenerator {
  generate(input: DocumentGenerationInput): Promise<DocumentGenerationResult>;
}
```

### Input shape
```json
{
  "artifact": {},
  "format": "pptx",
  "template": {},
  "branding": {},
  "options": {
    "includeAppendix": true
  }
}
```

### Output shape
```json
{
  "filePath": "/tmp/export.pptx",
  "mimeType": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "metadata": {}
}
```

---

## 11. Error Handling Strategy

### API error categories
- `UNAUTHORIZED`
- `FORBIDDEN`
- `NOT_FOUND`
- `VALIDATION_ERROR`
- `CONFLICT`
- `STAGE_TRANSITION_BLOCKED`
- `INTEGRATION_ERROR`
- `PROVIDER_TIMEOUT`
- `RATE_LIMITED`
- `JOB_NOT_RETRYABLE`
- `INTERNAL_ERROR`

### Principles
- Never fail silently.
- Persist async errors in `jobs.error_json` and `job_logs`.
- Show actionable UI states with retry where safe.
- Provider-specific error details should be logged, but user-facing text should remain concise and non-secret-bearing.

### UI behavior
- Request-level failures: toast + inline state.
- Job failures: visible status card with retry button and latest error summary.
- Partial scoring failures: show successful providers, mark missing ones degraded, still compute result only if minimum provider threshold met.

### Validation
- Zod at request boundary.
- Schema checks for canonical artifact payload before saving version.
- Template compatibility checks before export job starts.

---

## 12. Folder Structure

```text
presales-orchestrator/
├── app/
│   ├── (auth)/login/page.tsx
│   ├── (protected)/engagements/page.tsx
│   ├── (protected)/engagements/new/page.tsx
│   ├── (protected)/engagements/[id]/page.tsx
│   ├── (protected)/engagements/[id]/intake/page.tsx
│   ├── (protected)/engagements/[id]/artifacts/[artifactId]/page.tsx
│   ├── (protected)/engagements/[id]/artifacts/[artifactId]/versions/[versionId]/page.tsx
│   ├── (protected)/approvals/page.tsx
│   ├── (protected)/review/[gateId]/page.tsx
│   ├── (protected)/admin/page.tsx
│   └── api/v1/**/route.ts
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── engagements/
│   │   ├── intake/
│   │   ├── artifacts/
│   │   ├── approvals/
│   │   ├── scoring/
│   │   ├── integrations/
│   │   ├── jobs/
│   │   ├── audit/
│   │   └── admin/
│   ├── components/
│   │   ├── layout/
│   │   ├── engagements/
│   │   ├── intake/
│   │   ├── artifacts/
│   │   ├── approvals/
│   │   ├── diff/
│   │   └── ui/
│   ├── lib/
│   │   ├── db/
│   │   ├── auth/
│   │   ├── queue/
│   │   ├── s3/
│   │   ├── logger/
│   │   ├── env/
│   │   └── validation/
│   ├── adapters/
│   │   ├── meetminds/
│   │   ├── pricing-tool/
│   │   ├── llm/
│   │   ├── email/
│   │   └── docgen/
│   ├── types/
│   ├── hooks/
│   ├── stores/
│   └── styles/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── workers/
│   ├── index.ts
│   ├── processors/
│   │   ├── intake.processor.ts
│   │   ├── generation.processor.ts
│   │   ├── scoring.processor.ts
│   │   ├── notifications.processor.ts
│   │   └── export.processor.ts
│   └── shared/
├── templates/
│   ├── pptx/
│   ├── docx/
│   └── xlsx/
├── public/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── scripts/
├── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## 13. Infra Design for Stratos

## 13.1 Environment strategy

### Dev
- Goal: low-friction team environment.
- Stack:
  - Next.js app via Docker Compose or local dev
  - local PostgreSQL or shared dev RDS
  - local object storage emulator optional, otherwise dev S3 bucket
  - MailHog for email preview
- Seeds: demo engagements/templates

### Staging
- Goal: QA/UAT, production-like validation.
- Stack:
  - ECS Fargate web service
  - ECS Fargate worker service
  - RDS PostgreSQL
  - private S3 buckets
  - SES sandbox or limited verified sending
- Deploy on merge to `main` after checks pass.

### Production
- Goal: internal reliable usage.
- Stack:
  - ECS Fargate web + worker autoscaling
  - Multi-AZ RDS PostgreSQL
  - encrypted S3 buckets
  - SES production sending
  - CloudWatch alarms + Sentry + uptime monitor
  - Secrets Manager-managed creds
- Access:
  - internal domain
  - optional VPN/IP restriction

## 13.2 CI/CD pipeline

### GitHub Actions stages
1. `lint-type-test`
   - install
   - eslint
   - `tsc --noEmit`
   - unit tests
2. `build`
   - Next.js production build
   - worker build
3. `db-verify`
   - Prisma format/validate
   - migration check against ephemeral postgres
4. `containerize`
   - build Docker image
   - push to ECR
5. `deploy-dev/staging`
   - ECS deploy
   - smoke checks
6. `deploy-prod`
   - manual approval
   - ECS deploy
   - post-deploy smoke checks

### Deployment strategy
- Rolling deploy for web and worker services.
- Run DB migrations as controlled pre-deploy step for additive changes.
- Avoid destructive migrations without explicit release window.

## 13.3 Secrets management
- Google OIDC secrets
- DB connection strings
- LLM API keys
- MeetMinds++ token
- Pricing tool creds
- SES config
All stored in AWS Secrets Manager / SSM, never in repo.

## 13.4 Monitoring and alerts
- Error rate
- API p95 latency
- queue depth
- job failure rate
- failed exports
- failed approval emails
- DB CPU/storage/connection saturation

---

## 14. AI / LLM Provider Abstraction and Scoring Pipeline Design

## 14.1 AI provider abstraction
Keep Sage’s work isolated behind provider interfaces.

### Core concepts
- `PromptTemplateService`
- `LLMProviderRegistry`
- `GenerationService`
- `ScoringService`
- `ResponseNormalizer`
- `SafetyRedactor`

### Generation pipeline
1. Load template + context snapshot.
2. Build structured prompt with schema target.
3. Provider returns raw output.
4. Normalize into canonical JSON schema.
5. Validate with schema.
6. If invalid and recoverable, run one repair pass.
7. Save version and emit audit event.

### Why this design
- Prevents provider-specific formats leaking into domain logic.
- Makes swapping model providers a config choice rather than refactor.
- Supports both content generation and compliance scoring with shared plumbing.

## 14.2 Scoring pipeline

### Step-by-step
1. Extract requirements from RFP/source file into normalized list.
2. Build scoring rubric with explicit criteria and weighting.
3. Chunk artifact by stable sections for evidence mapping.
4. Fan out same scoring input to 3 providers.
5. Parse outputs into common result schema.
6. Compute consensus summary:
   - weighted mean overall score
   - per-criterion average
   - variance and disagreement flag
   - evidence coverage analysis
   - recommendation set grouped by section
7. Persist raw provider results + normalized consensus.
8. Surface uncertainty when providers disagree beyond threshold.

### Suggested thresholds
- `variance_score < 8`: low disagreement
- `8–15`: medium disagreement, warn user
- `>15`: high disagreement, require human review before gate opens

### Minimum viable rubric areas
- requirement coverage
- technical fit
- delivery clarity
- assumptions transparency
- pricing coherence (for proposal where relevant)
- risk/mitigation completeness

### Anti-overengineering decisions
- No agent graph runtime.
- No autonomous recursive self-critique loops.
- One repair pass max for invalid JSON output.
- No vector DB in v1; use curated context + uploaded sources + normalized transcript data.

---

## 15. Spec Open Questions Resolved

| Open question | Decision |
|---|---|
| Auth mode | Google Workspace SSO via Auth.js/OIDC |
| Deployment target | AWS ECS Fargate + RDS + S3 + SES |
| Doc generation library | PptxGenJS for PPTX, `docx` for DOCX, ExcelJS for XLSX |
| Minimum diff UX | section-level JSON diff + rendered side-by-side preview |
| Marketing collateral in v1 | backend-capable but hidden behind feature flag |
| Expected load | low-to-moderate internal concurrency; design for 10–20 active concurrent users initially |
| Pricing tool API | wrap in internal adapter regardless of native API quality |
| MeetMinds++ structure quality | always normalize before domain use |

---

## 16. Major Risks / Open Questions Remaining
1. **Template quality risk:** PPTX/DOCX output quality depends heavily on having disciplined branded templates early.
2. **Integration maturity risk:** MeetMinds++ and Pricing Tool contracts may shift; adapter layer reduces blast radius but not delivery uncertainty.
3. **Approval policy calibration:** minimum approver counts and invalidation rules may need business tuning after first real usage.
4. **Scoring trust calibration:** leadership may want proof that multi-LLM scoring is useful and not noisy; pilot rubric evaluation is important.
5. **Role/group mapping details:** exact Google Workspace group-to-role mapping still needs confirmation from IT/admin.

This LLD is intentionally detailed enough for implementation without drifting into platform overdesign.