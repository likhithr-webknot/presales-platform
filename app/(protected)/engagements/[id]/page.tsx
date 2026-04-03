import { notFound } from 'next/navigation';
import { Card, StatusChip } from '@/components/ui';
import { engagementDetails } from '@/lib/mock-data';

export default function EngagementDetailPage({ params }: { params: { id: string } }) {
  const detail = engagementDetails[params.id];

  if (!detail) {
    notFound();
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.3fr,0.9fr]">
      <Card title={detail.clientName} subtitle={detail.opportunityTitle}>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {detail.metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="mb-2 text-xs uppercase tracking-[0.16em] text-[#7C93AD]">{metric.label}</div>
              <div className="mb-2 text-lg font-semibold text-[#EAF4FF]">{metric.value}</div>
              <StatusChip label="Live" tone={metric.tone} />
            </div>
          ))}
        </div>
      </Card>

      <Card title="Next action" subtitle="What should move this engagement forward">
        <div className="text-sm text-[#AFC4DA]">{detail.nextAction}</div>
      </Card>

      <Card title="Artifacts" subtitle="Current working set">
        <div className="space-y-3">
          {detail.artifacts.map((artifact) => (
            <div key={artifact.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="font-medium text-[#EAF4FF]">{artifact.title}</div>
              <div className="mt-1 text-sm text-[#AFC4DA]">Status: {artifact.status}</div>
              <div className="text-xs text-[#7C93AD]">Updated {artifact.updatedAt}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Gate status" subtitle="Proposal workflow visibility">
        <div className="space-y-3">
          {detail.gates.map((gate) => (
            <div key={gate.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="font-medium text-[#EAF4FF]">{gate.name}</div>
                <StatusChip label={gate.status} tone={gate.tone} />
              </div>
              <div className="text-xs text-[#7C93AD]">Approval state will later bind to backend gate APIs.</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
