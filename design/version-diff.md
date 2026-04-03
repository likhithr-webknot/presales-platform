# Screen Spec — Version History & Diff

## Purpose
Let users compare two versions of an artifact and see what changed section by section.

## Layout
- Top compare bar with base version and target version selectors
- Diff summary chips:
  - sections changed
  - sections added
  - sections removed
- Desktop main area: side-by-side diff viewer
- Lower area: rendered preview comparison

## Visual Rules
- Added: green/cyan tinted highlight
- Removed: red tinted highlight
- Changed: yellow/blue callout depending context
- Stable section IDs displayed subtly

## Mobile
- Switch between `Summary`, `Diff`, and `Preview` tabs
