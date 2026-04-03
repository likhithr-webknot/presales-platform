'use client';

import Link from 'next/link';
import { useEngagements } from '@/hooks/use-engagements';
import { LoadingState } from '@/components/ui/loading-state';
import { SectionCard } from '@/components/ui/section-card';
import { StatusChip } from '@/components/ui/status-chip';
import { formatStageLabel } from '@/lib/utils';
import type { EngagementSummary, StatusTone } from '@/types/domain';

function toneForStatus(status: EngagementSummary['status']): StatusTone {
  switch (status) {
    case 'approved':
      return 'success';
    case 'blocked':
      return 'danger';
    case 'awaiting_review':
      return 'warning';
    default:
      return 'info';
  }
}

export function EngagementListPage() {
  const { data, isLoading } = useEngagements();

  if (isLoading) {
    return <LoadingState label="Loading engagements..." />;
  }

  return (
    <div className="page-shell">
      <SectionCard title="Engagements" subtitle="Filter, scan, and jump into active opportunities" action={<button className="text-sm text-accent">Create new</button>}>
        <div className="mb-4 flex flex-wrap gap-3 text-sm text-text-secondary">
          {['All stages', 'Awaiting review', 'Blocked', 'My engagements'].map((item) => (
            <button key={item} className="rounded-full border border-white/10 bg-surface-2 px-3 py-2 hover:border-accent/20 hover:text-text-primary">{item}</button>
          ))}
        </div>

        <div className="space-y-3">
          {data?.map((item) => (
            <div key={item.id} className="rounded-2xl border border-white/10 bg-surface-2/80 p-4 lg:flex lg:items-center lg:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="font-semibold">{item.clientName}</div>
                  <StatusChip label={formatStageLabel(item.currentStage)} tone={toneForStatus(item.status)} />
                  <span className="text-xs text-text-muted">Owner: {item.ownerName}</span>
                </div>
                <div className="text-sm text-text-secondary">{item.opportunityTitle}</div>
                <div className="text-xs text-text-muted">Blocker: {item.blockerSummary ?? 'None'}</div>
              </div>
              <div className="mt-4 flex items-center gap-3 lg:mt-0">
                <div className="text-xs text-text-muted">{item.lastActivityAt}</div>
                <Link href={`/engagements/${item.id}`} className="rounded-full border border-accent/30 bg-accent/10 px-3 py-2 text-sm text-accent">Open</Link>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
