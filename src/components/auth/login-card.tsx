import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export function LoginCard() {
  return (
    <div className="surface-card w-full max-w-lg">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 shadow-accent">
          <Sparkles className="h-5 w-5 text-accent" />
        </div>
        <div>
          <div className="text-sm text-text-secondary">Webknot Internal Access</div>
          <h1 className="text-2xl font-semibold text-text-primary">Presales Orchestrator</h1>
        </div>
      </div>
      <p className="text-sm text-text-secondary">Sprint 2 auth shell is ready for Forge’s Auth.js + Google Workspace SSO wiring. This page currently acts as the protected-entry placeholder without redesigning Pixel’s approved visual direction.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/engagements" className="rounded-full border border-accent/30 bg-accent px-4 py-2 text-sm font-semibold text-slate-900">Continue with Webknot SSO</Link>
        <button className="rounded-full border border-white/10 bg-surface-2 px-4 py-2 text-sm text-text-secondary">View access notes</button>
      </div>
    </div>
  );
}
