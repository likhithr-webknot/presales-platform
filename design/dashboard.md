# Screen Spec — Dashboard

## Purpose
Give AM/DM leadership a fast overview of active engagements, pending approvals, blocked work, recent artifact activity, and stage distribution.

## Layout
- Header: page title, date context, quick action button (`New Engagement`)
- Top KPI row:
  - Active engagements
  - Pending approvals
  - Blocked engagements
  - Deliverables due this week
- Main grid:
  - Left: engagement pipeline/status board
  - Center: recent activity feed
  - Right: approvals due + quick reminders
- Lower row:
  - stage distribution chart
  - latest exports / generated artifacts

## States
- Loading: KPI skeletons + panel skeletons
- Empty: “No active engagements yet” with CTA
- Error: inline retry panel

## Mobile
- KPI cards become stacked carousel/grid
- Status board becomes vertical list
- Right rail folds below main content
