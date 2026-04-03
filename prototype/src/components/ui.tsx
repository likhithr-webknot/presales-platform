import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import type { StatusTone } from '../data/mock';

const toneClassMap: Record<StatusTone, string> = {
  neutral: 'border-line/80 bg-shell text-muted',
  info: 'border-info/40 bg-info/10 text-info',
  success: 'border-success/40 bg-success/10 text-success',
  warning: 'border-warning/40 bg-warning/10 text-warning',
  danger: 'border-danger/40 bg-danger/10 text-danger',
  accent: 'border-accent/40 bg-accent/10 text-accent',
};

export function Shell({
  children,
  navItems,
}: {
  children: ReactNode;
  navItems: ReadonlyArray<{ label: string; path: string }>;
}) {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="mx-auto flex min-h-screen max-w-[1680px]">
        <aside className="hidden w-72 shrink-0 border-r border-line/70 bg-shell/85 px-5 py-6 backdrop-blur xl:block">
          <div className="mb-8 rounded-[28px] border border-line/70 bg-gradient-to-br from-accent/20 via-shell to-panel p-5 shadow-panel">
            <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-accent">Presales Orchestrator</p>
            <h1 className="mt-3 font-display text-2xl font-semibold text-ink">Operational command center</h1>
            <p className="mt-3 text-sm leading-6 text-muted">
              Internal prototype for engagement control, artifact reviews, approvals, and SOW execution.
            </p>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  [
                    'flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition',
                    isActive
                      ? 'border-accent/50 bg-accent/10 text-ink shadow-glow'
                      : 'border-transparent bg-panel/55 text-muted hover:border-line hover:bg-panel hover:text-ink',
                  ].join(' ')
                }
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-faint">/</span>
              </NavLink>
            ))}
          </nav>
        </aside>
        <div className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-line/70 bg-canvas/90 px-4 py-3 backdrop-blur md:px-6">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">Sprint 1 prototype</p>
                <p className="mt-1 text-sm text-muted">
                  Dark navy shell, realistic dummy data, responsive route coverage, no backend dependencies.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge tone="success">Prototype online</Badge>
                <Badge tone="info">No API mode</Badge>
                <Badge tone="warning">Design approval pending</Badge>
              </div>
            </div>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1 xl:hidden">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    [
                      'whitespace-nowrap rounded-full border px-3 py-2 text-xs transition',
                      isActive
                        ? 'border-accent/50 bg-accent/10 text-ink'
                        : 'border-line/70 bg-shell text-muted hover:text-ink',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </header>
          <main className="flex-1 px-4 py-5 md:px-6 md:py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

export function Page({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">{title}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{subtitle}</p>
        </div>
        {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
      </div>
      {children}
    </section>
  );
}

export function Panel({
  title,
  eyebrow,
  action,
  children,
  className = '',
}: {
  title?: string;
  eyebrow?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-[24px] border border-line/70 bg-panel/90 p-5 shadow-panel ${className}`}>
      {(title || eyebrow || action) && (
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            {eyebrow ? <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-accent">{eyebrow}</p> : null}
            {title ? <h3 className="mt-2 text-base font-semibold text-ink">{title}</h3> : null}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: StatusTone }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${toneClassMap[tone]}`}>
      {children}
    </span>
  );
}

export function Button({
  children,
  tone = 'primary',
  onClick,
}: {
  children: ReactNode;
  tone?: 'primary' | 'secondary' | 'ghost';
  onClick?: () => void;
}) {
  const classes =
    tone === 'primary'
      ? 'bg-accent text-canvas hover:bg-[#56DBFF]'
      : tone === 'secondary'
        ? 'border border-accent/40 bg-accent/10 text-accent hover:bg-accent/15'
        : 'border border-line/80 bg-shell text-muted hover:text-ink';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-accent/60 ${classes}`}
    >
      {children}
    </button>
  );
}

export function Metric({
  label,
  value,
  delta,
  tone,
}: {
  label: string;
  value: string;
  delta: string;
  tone: StatusTone;
}) {
  return (
    <Panel className="overflow-hidden">
      <div className="space-y-3">
        <p className="text-sm text-muted">{label}</p>
        <p className="font-display text-3xl font-semibold tracking-tight text-ink">{value}</p>
        <Badge tone={tone}>{delta}</Badge>
      </div>
    </Panel>
  );
}

export function StateTabs({
  state,
  onChange,
}: {
  state: 'live' | 'loading' | 'empty' | 'error';
  onChange: (value: 'live' | 'loading' | 'empty' | 'error') => void;
}) {
  const options: Array<'live' | 'loading' | 'empty' | 'error'> = ['live', 'loading', 'empty', 'error'];

  return (
    <div className="inline-flex rounded-full border border-line/70 bg-shell p-1">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={[
            'rounded-full px-3 py-1.5 text-xs font-medium capitalize transition',
            state === option ? 'bg-accent text-canvas' : 'text-muted hover:text-ink',
          ].join(' ')}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <Panel className="border-dashed">
      <div className="space-y-3 py-6 text-center">
        <p className="font-display text-2xl font-semibold text-ink">{title}</p>
        <p className="mx-auto max-w-xl text-sm leading-6 text-muted">{body}</p>
        {action ? <div className="pt-2">{action}</div> : null}
      </div>
    </Panel>
  );
}

export function ErrorState({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <Panel className="border-danger/40 bg-danger/10">
      <div className="space-y-2">
        <Badge tone="danger">Error state</Badge>
        <h3 className="text-lg font-semibold text-ink">{title}</h3>
        <p className="text-sm leading-6 text-muted">{body}</p>
      </div>
    </Panel>
  );
}

export function SkeletonBlock({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-2xl bg-shell ${className}`} />;
}
