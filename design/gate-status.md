# Gate Status View

## Purpose
Single-screen visibility into proposal, defense, and SOW gates so AMs can see blockers, reviewer progress, SLA risk, and invalidation impact without opening each artifact.

## Layout
- Header with engagement selector, active stage, and gate completion summary
- Horizontal gate tracker on desktop, stacked step cards on mobile
- Review queue table showing assigned reviewer, status, due date, and escalation state
- Side panel for invalidation warnings, reminders sent, and override log

## Core Modules
- Gate progress tracker
- Reviewer workload / SLA indicators
- Reminder timeline
- Approval invalidation summary
- Override and audit callouts

## States
- Loading: tracker shimmer and reviewer row skeletons
- Empty: no active gates for the selected engagement
- Error: gate service unavailable with retry and audit fallback note

## Notes
- Gate state labels must be explicit: pending, approved, approved with feedback, rejected, invalidated
- This screen should bias toward operational triage, not content preview
