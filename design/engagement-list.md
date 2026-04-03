# Engagement List Screen

## Purpose
Search, filter, and triage all presales engagements.

## Layout
- Sticky page header with filters and create button
- Desktop table with columns: client, opportunity, stage, status, owner, approvals, last activity
- Mobile card list with condensed metadata and quick status pills

## States
- Loading: table skeleton rows
- Empty: no results for selected filters
- Error: data fetch issue with retry button

## Interactions
- Search by client/opportunity/code
- Filter by stage, status, owner
- Row click opens engagement detail
- Secondary CTA opens new intake directly
