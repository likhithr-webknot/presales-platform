export default function HomePage() {
  return (
    <main style={{ padding: 24, fontFamily: 'sans-serif' }}>
      <h1>Presales Orchestrator</h1>
      <p>Backend foundation scaffolded for Sprint 2.</p>
      <ul>
        <li>Health: <code>/api/health</code></li>
        <li>Readiness: <code>/api/ready</code></li>
        <li>Engagement APIs: <code>/api/v1/engagements</code></li>
        <li>Intake APIs: <code>/api/v1/intake-sessions</code></li>
      </ul>
    </main>
  );
}
