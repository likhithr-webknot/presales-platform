'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ClipboardList, LayoutDashboard, MessageSquare, ShieldCheck } from 'lucide-react';
import { getMockSession } from '@/lib/auth/session';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/engagements', label: 'Engagements', icon: ClipboardList },
  { href: '/engagements/acme-payments-modernization', label: 'Workspace', icon: LayoutDashboard },
  { href: '/engagements/acme-payments-modernization/intake', label: 'Intake', icon: MessageSquare },
  { href: '/approvals', label: 'Approvals', icon: ShieldCheck },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const user = getMockSession();

  return (
    <div className="min-h-screen lg:flex">
      <aside className="border-b border-white/10 bg-[#0C1728]/90 px-4 py-5 lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r">
        <div className="mb-6">
          <div className="text-xs uppercase tracking-[0.24em] text-[#7C93AD]">Webknot</div>
          <div className="text-xl font-semibold text-[#EAF4FF]">Presales Orchestrator</div>
        </div>

        <nav className="grid gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-2xl border px-3 py-3 text-sm transition',
                  active
                    ? 'border-[#24D6FF]/30 bg-[#24D6FF]/10 text-[#EAF4FF]'
                    : 'border-transparent text-[#AFC4DA] hover:border-white/10 hover:bg-white/5 hover:text-[#EAF4FF]',
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-[#AFC4DA]">
          <div className="font-medium text-[#EAF4FF]">Signed in as</div>
          <div>{user?.fullName}</div>
          <div className="text-xs text-[#7C93AD]">{user?.email}</div>
        </div>
      </aside>

      <div className="flex-1">
        <header className="border-b border-white/10 bg-[#07111F]/80 px-4 py-4 backdrop-blur lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.24em] text-[#7C93AD]">Sprint 2 Foundation</div>
              <div className="text-lg font-semibold text-[#EAF4FF]">Production app shell</div>
            </div>
            <div className="rounded-full border border-[#24D6FF]/30 bg-[#24D6FF]/10 px-4 py-2 text-sm text-[#24D6FF]">Internal only</div>
          </div>
        </header>
        <main className="px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
