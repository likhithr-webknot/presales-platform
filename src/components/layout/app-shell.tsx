import Link from 'next/link';
import { Bell, ClipboardList, LayoutDashboard, MessageSquare, Settings2, ShieldCheck, Sparkles } from 'lucide-react';
import type { SessionUser } from '@/src/types/domain';
import { canAccessRoute } from '@/src/lib/routes';

const navItems = [
  { href: '/engagements', label: 'Engagements', icon: ClipboardList },
  { href: '/approvals', label: 'Approvals', icon: ShieldCheck },
  { href: '/engagements/acme-payments-modernization/intake', label: 'Intake', icon: MessageSquare },
];

export function AppShell({ children, session }: { children: React.ReactNode; session: SessionUser }) {
  return (
    <div className="min-h-screen bg-app text-text-primary">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="border-b border-white/10 bg-surface-1/80 px-4 py-4 backdrop-blur lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r lg:px-5 lg:py-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 shadow-accent">
              <Sparkles className="h-5 w-5 text-accent" />
            </div>
            <div>
              <div className="text-sm font-medium text-text-secondary">Webknot Technologies</div>
              <div className="text-lg font-semibold">Presales Orchestrator</div>
            </div>
          </div>

          <nav className="grid gap-2">
            <Link href="/engagements" className="flex items-center gap-3 rounded-2xl border border-accent/30 bg-accent/10 px-3 py-3 text-sm text-text-primary shadow-accent">
              <LayoutDashboard className="h-4 w-4" /> Dashboard
            </Link>
            {navItems
              .filter((item) => canAccessRoute(session, item.href))
              .map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-2xl px-3 py-3 text-sm text-text-secondary transition hover:border-white/10 hover:bg-white/5 hover:text-text-primary">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            <div className="mt-2 flex items-center gap-3 rounded-2xl px-3 py-3 text-sm text-text-muted">
              <Settings2 className="h-4 w-4" /> Admin coming Sprint 4
            </div>
          </nav>

          <div className="mt-6 rounded-2xl border border-accent/20 bg-accent/10 p-4 text-sm text-text-secondary">
            <div className="mb-2 flex items-center gap-2 text-text-primary"><Bell className="h-4 w-4 text-accent" /> Approval pulse</div>
            3 gates need human input in the next 24 hours. Keep review momentum high.
          </div>
        </aside>

        <main className="flex-1">
          <header className="sticky top-0 z-10 border-b border-white/10 bg-app/80 px-4 py-4 backdrop-blur lg:px-8">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.24em] text-text-muted">Internal Ops Dashboard</div>
                <div className="text-xl font-semibold">Presales lifecycle control center</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="rounded-full border border-white/10 bg-surface-2 px-4 py-2 text-sm text-text-secondary">{session.fullName}</div>
                <Link href="/engagements/acme-payments-modernization/intake" className="rounded-full border border-accent/30 bg-accent px-4 py-2 text-sm font-semibold text-slate-900">New intake</Link>
              </div>
            </div>
          </header>
          <div className="px-4 py-4 lg:px-8 lg:py-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
