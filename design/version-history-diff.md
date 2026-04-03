# Version History / Diff Screen

## Purpose
Compare versions with clear semantic changes, approval invalidation visibility, and readable before/after review.

## Layout
- Header with version metadata, impact summary, and invalidation warning
- Side-by-side diff panes on desktop
- Tabbed stacked panes on mobile
- Change navigator listing changed sections only

## States
- Loading: split-pane skeletons
- Empty: no previous version available
- Error: diff generation unavailable

## Accessibility
- Additions/removals labeled in text, not just color.
- Diff summary available as plain language bullets.
