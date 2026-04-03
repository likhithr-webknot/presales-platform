# Presales Orchestrator Prototype

Sprint 1 React prototype for the internal Presales Orchestrator workflow shell.

## Stack
- Vite
- React
- TypeScript
- Tailwind CSS
- React Router

## Run locally
```bash
npm install
npm run dev
```

Open the printed local URL in your browser. Vite defaults to `http://localhost:5173`.

## Build validation
```bash
npm run build
```

## Routes
- `/dashboard`
- `/engagements`
- `/engagements/:id`
- `/intake`
- `/artifact-review`
- `/version-history`
- `/approvals`
- `/reviewer`
- `/defense-approval`
- `/sow-walkthrough`
- `/admin/templates`

## Prototype behavior
- Realistic dummy data only, with no backend or API dependencies
- Shared shell and reusable cards, badges, tables, and timeline primitives
- Per-page loading, empty, and error state toggles
- Responsive layouts for desktop and mobile
- Dark navy operational UI with electric cyan accents
