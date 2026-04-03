# Screen Spec — Admin / Templates

## Purpose
Let admins manage document templates, feature flags, and integration/provider health.

## Layout
- Top tabs:
  - Templates
  - Feature Flags
  - Integrations
- Templates tab: list/grid of active templates with version chips
- Feature Flags tab: toggle rows with descriptions
- Integrations tab: status cards for MeetMinds++, Pricing Tool, Email, LLM providers

## States
- healthy
- degraded
- disabled
- configuration missing

## UX Notes
- This is operational, not decorative.
- Emphasize status, version, and last checked timestamps.
