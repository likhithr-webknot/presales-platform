# Engagement Detail Screen

## Purpose
Single engagement control tower showing status, artifacts, stage progression, approvals, risks, and activity.

## Layout
- Header with client, opportunity, stage badge, owner, last update, quick actions
- Summary cards for engagement health, current artifact, pending approvals, blockers
- Artifact panel list
- Gate tracker / status rail
- Activity timeline
- Side panel for context snapshot and linked source files

## Responsive
- Desktop uses 2-column or 3-column grid
- Mobile stacks summary -> artifacts -> gates -> activity -> context

## States
- Loading: structured card skeletons
- Empty: no artifacts yet
- Error: full-width warning panel
