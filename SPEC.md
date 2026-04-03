# SPEC.md — Presales Orchestrator Agent

## Product Summary
The Presales Orchestrator Agent is an internal AI-powered system for Webknot Technologies that helps AMs and DMs create presales collateral across the full sales lifecycle. It acts as a conversational control layer that gathers inputs, routes work to specialized agents/tools, manages approvals and stage gates, and assembles reviewable, meeting-ready deliverables.

The system should optimize for speed, traceability, modular updates, and human-controlled review loops. It should not behave like a fully autonomous sales bot. Humans stay in control of approvals, overrides, and final delivery.

## Objectives
- Reduce presales collateral creation time across Stage 1 to Stage 5.
- Centralize engagement context so AMs do not have to re-enter the same information repeatedly.
- Enforce structured review and approval workflows for proposals, defense decks, and SOWs.
- Keep every output modular, versioned, and auditable.
- Integrate with existing Webknot tools like MeetMinds++ and Estimation & Pricing.
- Support future expansion into marketing collateral generation without bloating v1.

## Target Users
### Primary Users
- **AM (Account Manager):** primary operator across the full presales lifecycle.
- **DM (Delivery Manager):** participates primarily in SOW refinement and approval.

### Secondary Users
- **Reviewers:** designated stakeholders for proposal gates.
- **Sales Head:** approver for proposal defense collateral.
- **Leadership/Admin:** audit visibility and configuration oversight.

## User Stories
- **US-01** As an AM, I want to describe what collateral I need in natural language so I do not have to fill long forms.
- **US-02** As an AM, I want the system to identify missing inputs and ask only targeted follow-up questions.
- **US-03** As an AM, I want to upload files like RFPs, requirement docs, Q&A sheets, and old proposals so the system can use them.
- **US-04** As an AM, I want the system to retrieve and use MeetMinds++ call notes/transcripts.
- **US-05** As an AM, I want the system to detect the requested collateral type automatically.
- **US-06** As an AM, I want research and Webknot context gathering to run in parallel where possible.
- **US-07** As an AM, I want draft outputs shown before finalization so I can iterate safely.
- **US-08** As an AM, I want to request targeted revisions without regenerating everything.
- **US-09** As an AM, I want proposal stage gates with reviewer approvals and reminders.
- **US-10** As an AM, I want multi-LLM compliance scoring against the RFP before review.
- **US-11** As an AM, I want the system to flag when changes invalidate prior approvals.
- **US-12** As an AM, I want full version history and diff visibility.
- **US-13** As an AM, I want engagement status visibility and blocker tracking.
- **US-14** As a reviewer, I want to review only the assigned deliverables and submit approval or feedback.
- **US-15** As a Sales Head, I want to review and approve/reject the defense deck.
- **US-16** As a DM, I want to iteratively confirm SOW sections and co-approve the final SOW.
- **US-17** As leadership, I want a full audit trail of approvals, comments, transitions, and changes.

## Functional Requirements

### 1. Engagement Intake & Context Capture
- Accept conversational input from AM/DM.
- Extract structured fields such as:
  - client name
  - industry/domain
  - opportunity context
  - contact details
  - meeting context
  - desired output type
  - framing instructions
- Detect missing information based on requested collateral type.
- Support file uploads for PDF, DOCX, XLSX.
- Support MeetMinds++ transcript references or retrieval.
- Create or attach to an existing engagement context.

### 2. Collateral Type Detection
The system must detect or allow explicit selection of:
- First Meeting Deck
- Post-Discovery Deck
- Technical Proposal
- Proposal Defense Deck
- Statement of Work
- Commercial Estimation / BOM
- Case Study Document
- Marketing / Thought Leadership output

Default format behavior:
- Stage 1 and 2: slide deck
- Proposal and SOW: DOCX
- output format override allowed by AM

### 3. Orchestration & Routing
- Determine which logical agent modules to invoke based on stage and collateral type.
- Support parallel execution where dependencies allow.
- Support sequential execution where dependencies exist.
- Route structured outputs between modules through the orchestrator only.
- Surface errors; no silent failures.

### 4. Stage-Specific Workflows
#### Stage 1 — First Meeting
- invoke research + Webknot context modules
- produce first-meeting-ready deck content

#### Stage 2 — Post-Discovery
- retrieve discovery transcript from MeetMinds++
- enrich with research, Webknot context, case studies
- produce deeper solution-oriented deck

#### Stage 3 — Proposal
- run narrative, technical solution, pricing, case studies, packaging
- support three formal gates:
  - Gate 1: Storyline/Structure
  - Gate 2: Technical Solution
  - Gate 3: Pricing & Estimates
- run compliance scoring before review

#### Stage 4 — Defense
- use approved proposal as source context
- generate defense deck and Q&A cheat sheet
- require Sales Head approval gate

#### Stage 5 — SOW
- use approved proposal as baseline
- run section-by-section SOW creation flow
- require dual AM + DM approval

### 5. Review & Feedback Loops
- Present drafts to AM before finalization.
- Accept natural language feedback.
- Route revisions to the appropriate module.
- Support multiple revision cycles.
- Maintain modular sections/components so edits can be localized.

### 6. Approval & Gate Management
- Send review requests to AM and designated reviewers.
- Track status values:
  - pending
  - approved
  - approved with feedback
  - rejected
- Support configurable minimum reviewer count.
- Support alternate reviewers.
- Support reminders when approvals stall.
- Allow AM override with audit trail.

### 7. Compliance Scoring
- Compare proposal/defense output against client requirements or RFP.
- Run scoring using multiple LLM providers.
- Produce scoring matrix and improvement suggestions.
- Flag high-variance/high-uncertainty areas for human judgment.
- Store scoring snapshots per reviewed version.

### 8. Versioning, Audit, and Diff
- Maintain version history for all meaningful artifacts.
- Track metadata: who changed what, when, and why.
- Support diff visibility between versions.
- Log approvals, transitions, reminders, overrides, and post-approval edits.

### 9. Context Carry-Forward
- Carry approved context forward across stages.
- Avoid repetitive data entry for AM.
- Preserve stage-specific snapshots so later edits do not silently mutate earlier history.

### 10. Engagement Tracking
- Track current stage and engagement status.
- Show blockers and pending approvals.
- Allow AM to query current status at any time.

### 11. Integrations
- MeetMinds++ transcript retrieval API
- Estimation & Pricing Tool API
- Multi-LLM APIs for compliance scoring
- Email notifications for approval workflows
- Document generation for PPTX, DOCX, XLSX

## Non-Functional Requirements
- **Auditability:** all approvals, state transitions, and artifact changes must be traceable.
- **Reliability:** failed jobs must be visible and retryable.
- **Modularity:** outputs must be versioned and sectionally reusable.
- **Security:** role-based access and engagement-level data isolation.
- **Usability:** AM flow should feel conversational and low-friction.
- **Performance:** normal orchestration operations should feel responsive; long-running tasks should run asynchronously with visible status.
- **Schema discipline:** all internal agent/module handoffs must use structured JSON.
- **Extensibility:** integrations and LLM providers should be swappable via adapters.

## Screens / Pages
- Login / access entry
- Engagement list
- Engagement detail dashboard
- New collateral / intake screen
- Artifact review screen
- Version history / diff screen
- Approval inbox / requests screen
- Gate status view
- Reviewer view
- Sales Head defense approval view
- SOW walkthrough view
- Admin/template/config view

## Team Composition
Active specialists for this project:
- **Atlas** — architecture and system design
- **Kira** — sprint planning
- **Pixel** — UI/UX and internal web app prototype
- **Forge** — backend implementation
- **Nova** — frontend implementation
- **Warden** — review gate
- **Sentinel** — QA gate
- **Stratos** — infra/deployment
- **Sage** — AI/LLM integration and compliance scoring design

Inactive unless scope expands:
- **Blaze** — no mobile app requirement currently
- **Flux** — no major data/analytics pipeline scope yet beyond operational storage

## Out of Scope (v1)
- External client-facing portal
- Real-time collaborative document editing
- Generic workflow builder / no-code orchestration editor
- Agent-to-agent direct mesh communication
- Advanced self-learning optimization from win/loss analytics
- Full knowledge graph / vector-first knowledge platform unless proven necessary
- Fully autonomous outbound sales actions
- Public multi-tenant SaaS packaging

## Open Questions / Assumptions
### Assumptions
- v1 is for internal Webknot usage only.
- Human approval remains mandatory for proposal gates, defense, and SOW finalization.
- MeetMinds++ and Pricing Tool can expose callable APIs or wrappers.
- Webknot context data can be curated into a structured internal repository.
- Templates/brand assets are available or can be assembled during implementation.

### Open Questions for Architecture / LLD
- What auth mode should v1 use: internal email/password, Google Workspace SSO, or another SSO?
- What deployment target does Webknot prefer for internal tools?
- What exact document generation library/approach should be used for PPTX/DOCX/XLSX?
- What is the minimum acceptable review UX for diffing structured proposal sections?
- Should marketing collateral be enabled in v1 UI or kept as backend capability only?
- What is the expected concurrency/load for internal usage in the first 6 months?
- Does the Pricing Tool already support stable JSON APIs, or is an adapter wrapper needed?
- Is MeetMinds++ output already structured enough, or do we need a parsing/normalization layer?
