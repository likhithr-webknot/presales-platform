# Design System — Presales Orchestrator

## Brand Intent
An internal command-center interface for Webknot’s presales team: premium, calm, operational, and sharp. The UI should feel trustworthy under pressure, with clear status visibility and fast scan-ability.

## Visual Direction
- **Mood:** executive ops dashboard
- **Core palette:** dark navy foundations, electric cyan accents, subtle glass surfaces
- **Typography:** Space Grotesk for a sharper internal-product voice, compact but readable
- **Density:** high-information, not cramped
- **Motion:** restrained, quick, purposeful

## Color Tokens

### Foundations
- `bg-app`: `#07111F`
- `bg-surface-1`: `#0C1728`
- `bg-surface-2`: `#122033`
- `bg-surface-3`: `#17283F`
- `bg-elevated`: `#1B3150`

### Text
- `text-primary`: `#EAF4FF`
- `text-secondary`: `#AFC4DA`
- `text-muted`: `#7C93AD`
- `text-disabled`: `#5B6D84`

### Accent
- `accent-primary`: `#24D6FF`
- `accent-primary-hover`: `#55E0FF`
- `accent-soft`: `rgba(36, 214, 255, 0.14)`
- `accent-border`: `rgba(36, 214, 255, 0.28)`

### Status
- `success`: `#20D39B`
- `warning`: `#FFB54D`
- `danger`: `#FF6B7A`
- `info`: `#66A8FF`
- `pending`: `#A38BFF`

### Borders & Dividers
- `border-subtle`: `rgba(255,255,255,0.08)`
- `border-default`: `rgba(255,255,255,0.12)`
- `border-strong`: `rgba(255,255,255,0.18)`

## Typography
- **Font family:** Space Grotesk, ui-sans-serif, system-ui, sans-serif
- **Display:** 30/38 semibold
- **H1:** 24/32 semibold
- **H2:** 20/28 semibold
- **H3:** 16/24 semibold
- **Body:** 14/22 regular
- **Body compact:** 13/20 regular
- **Caption:** 12/16 medium
- **Mono/meta:** JetBrains Mono, 12/16

## Spacing Scale
- `1` = 4px
- `2` = 8px
- `3` = 12px
- `4` = 16px
- `5` = 20px
- `6` = 24px
- `8` = 32px
- `10` = 40px
- `12` = 48px

## Radius
- `sm`: 10px
- `md`: 14px
- `lg`: 18px
- `xl`: 24px
- `pill`: 999px

## Shadows
- `shadow-panel`: `0 10px 30px rgba(0,0,0,0.24)`
- `shadow-focus`: `0 0 0 4px rgba(36,214,255,0.16)`
- `shadow-accent`: `0 12px 40px rgba(36,214,255,0.15)`

## Layout Rules
- App shell uses a left nav + top utility bar + scrollable page body.
- Content width max: 1440px.
- Standard page padding: 24px desktop, 16px tablet/mobile.
- Cards should stack vertically on small screens and use 12-column grid on desktop.

## Core Components

### Buttons
- Primary: cyan fill, dark text
- Secondary: dark surface, subtle border
- Ghost: transparent with hover fill
- Danger: red tinted outline or fill

### Inputs
- Dark background, subtle border, bright focus ring
- Labels always visible; helper text below
- Validation shown inline under field

### Cards
- Rounded elevated dark panels
- Title row + metadata row + body
- Optional right-side actions

### Tables / Lists
- Dense but readable row spacing
- Hover highlight on row
- Sticky header on longer tables

### Status Chips
- Rounded pill, tinted background
- Color-coded by workflow state
- Used for stage, approval, job, export, and score status

### Tabs
- Underlined or pill segmented tabs on desktop
- Horizontal scroll on mobile

### Timeline / Audit
- Vertical line with event nodes
- Timestamp + actor + short summary

## Interaction States
- **Loading:** skeleton blocks, shimmer only on large content loads
- **Empty:** clear empty-state message + primary action
- **Error:** inline error panel with retry affordance
- **Disabled:** low-contrast but still readable
- **Selected:** cyan border and soft glow

## Accessibility Notes
- Minimum contrast target: WCAG AA for primary text and actions
- Focus states always visible on keyboard navigation
- Never rely on color alone for status; pair with label/icon
- Touch targets minimum 40x40 on compact screens

## Responsive Behavior
- **Mobile (375–767):** single-column, nav collapses to drawer, cards stack, diff uses tabs instead of side-by-side
- **Tablet (768–1023):** two-column where useful, condensed side rail
- **Desktop (1024+):** full shell, multi-column dashboards, side-by-side review/diff layouts

## Page-Level UX Principles
- Users should always know:
  - current engagement
  - current stage
  - what is blocked
  - what needs approval
- what changed since last version
- Primary actions should never be hidden behind ambiguous menus.
- Approval/review flows should feel lightweight, not bureaucratic.
- Navigation should feel like an internal command center rather than a generic SaaS dashboard.
