import Link from 'next/link';
import { Card, StatusChip } from '@/components/ui';
import { engagementSummaries } from '@/lib/mock-data';

function toneForStatus(status: string) {
  if (status === 'blocked') return 'danger' as const;
  if (status === 'awaiting_review') return 'warning' as const;
  if (status === 'approved') return 'success' as const;
  return 'info' as const;
}

export default function EngagementsPage() {
  return (
    <Card title="Engagements" subtitle="Core Sprint 2 engagement list page wired to service boundaries">
      <div className="space-y-3">
        {engagementSummaries.map((engagement) => (
          <div key={engagement.id} className="rounded-2xl border border-white/10 bg-white/5 p-4 lg:flex lg:items-center lg:justify-between">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <div className="font-semibold text-[#EAF4FF]">{engagement.clientName}</div>
                <StatusChip label={engagement.currentStage} tone={toneForStatus(engagement.status)} />
              </div>
              <div className="text-sm text-[#AFC4DA]">{engagement.opportunityTitle}</div>
              <div className="mt-1 text-xs text-[#7C93AD]">Owner: {engagement.ownerName} · Last activity: {engagement.lastActivityAt}</div>
            </div>
            <Link href={`/engagements/${engagement.id}`} className="mt-3 inline-flex rounded-full border border-[#24D6FF]/30 bg-[#24D6FF]/10 px-4 py-2 text-sm text-[#24D6FF] lg:mt-0">
              Open workspace
            </Link>
          </div>
        ))}
      </div>
    </Card>
  );
}
