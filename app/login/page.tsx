export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md rounded-[24px] border border-white/10 bg-[#0C1728]/90 p-8 shadow-2xl">
        <div className="mb-3 text-sm uppercase tracking-[0.24em] text-[#7C93AD]">Webknot Internal</div>
        <h1 className="mb-2 text-3xl font-semibold">Presales Orchestrator</h1>
        <p className="mb-6 text-sm text-[#AFC4DA]">Sprint 2 foundation: auth shell placeholder for Google Workspace SSO.</p>
        <button className="w-full rounded-full bg-[#24D6FF] px-4 py-3 font-semibold text-slate-900">Continue with Google</button>
      </div>
    </main>
  );
}
