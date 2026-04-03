# Screen Spec — Engagement List & Detail

## Engagement List
### Purpose
Browse, filter, and open engagements quickly.

### Layout
- Filter bar: search, stage, status, owner
- Table/list columns:
  - client
  - opportunity
  - stage
  - status
  - blocker
  - last activity
  - owner
- Row click opens detail page

### States
- Empty: no engagements match filters
- Loading: table skeleton
- Error: error banner with retry

## Engagement Detail
### Purpose
Serve as mission control for a single engagement.

### Layout
- Header with client name, stage chip, owner, quick actions
- Summary cards:
  - engagement health
  - open blockers
  - pending approvals
  - latest artifact version
- Main content:
  - artifact list
  - gate status board
  - context snapshot panel
  - activity timeline

### Mobile
- Summary cards stack
- Artifact list becomes card feed
- Timeline appears below gate status
