'use client';

import Link from 'next/link';
import { useEngagementDetail } from '@/hooks/use-engagements';
import { LoadingState } from '@/components/ui/loading-state';
import { SectionCard } from '@/components/ui/section-card';
import { StatusChip } from '@/components/ui/status-chip';

export function EngagementDetailPage({ engagementId }: { engagementId: string }) {
  const { data, isLoading } = useEngagementDetail(engagementId);

  if (isLoading || !data) {
    return <LoadingState label="Loading engagement workspace..." />;
  }

  return (
    <div className="page-shell">
      <SectionCard title={data.clientName} subtitle={data.opportunitySummary} action={<button className="text-sm text-accent">Advance stage</button>}>
        <div className="grid gap-4 lg:grid-cols-4">
          {data.metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-white/8 bg-surface-2 p-4">
              <div className="mb-2 text-xs uppercase tracking-[0.18em] text-text-muted">{metric.label}</div>
              <div className="mb-2 text-xl font-semibold">{metric.value}</div>
              <StatusChip label="Live" tone={metric.tone} />
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard title="Artifact timeline" subtitle="Current working set">
          <div className="space-y-3">
            {data.artifacts.map((artifact) => (
              <div key={artifact.id} className="flex items-center justify-between rounded-2xl border border-white/8 bg-surface-2 px-4 py-3">
                <div>
                  <div className="font-medium">{artifact.title}</div>
                  <div className="text-xs text-text-muted">Updated {artifact.updatedAt}</div>
                </div>
                <span className="text-sm text-text-secondary">{artifact.status}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Gate status" subtitle="Formal approvals across proposal stage">
          <div className="space-y-3">
            {data.gates.map((gate) => (
              <div key={gate.id} className="rounded-2xl border border-white/8 bg-surface-2 p-4">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="text-sm font-medium">{gate.name}</div>
                  <StatusChip label={gate.status} tone={gate.tone} />
                </div>
                <div className="text-xs text-text-muted">Version tracked with invalidation rules and audit trail.</div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <SectionCard title="Activity timeline" subtitle="Recent actions and blockers">
          <div className="space-y-3">
            {data.activity.map((item) => (
              <div key={item.id} className="rounded-2xl border border-white/8 bg-surface-2 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <div className="font-medium">{item.actor}</div>
                  <StatusChip label={item.time} tone={item.tone} />
                </div>
                <p className="text-sm text-text-secondary">{item.text}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Next actions" subtitle="Sprint 2-ready workflow handoff">
          <div className="space-y-3 text-sm text-text-secondary">
            <p>{data.nextAction}</p>
            <p>Forge can wire this page to `/api/v1/engagements/:engagementId` and open-gates endpoints without touching the shell structure.</p>
            <div className="flex flex-wrap gap-2">
              <Link href={`/engagements/${engagementId}/intake`} className="rounded-full border border-accent/30 bg-accent px-3 py-2 font-semibold text-slate-900">Open intake</Link>
              <button className="rounded-full border border-white/10 bg-surface-2 px-3 py-2 text-text-secondary">View artifacts</button>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
