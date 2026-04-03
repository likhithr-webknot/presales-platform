import { Card, StatusChip } from '@/components/ui';
import { engagementDetails } from '@/lib/mock-data';

const detail = engagementDetails['acme-payments-modernization'];

export default function ApprovalsPage() {
  return (
    <Card title="Approvals inbox" subtitle="Sprint 2 shell for assigned gate decisions">
      <div className="space-y-3">
        {detail.gates.map((gate) => (
          <div key={gate.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="mb-2 flex items-center justify-between gap-3">
              <div className="font-medium text-[#EAF4FF]">{gate.name}</div>
              <StatusChip label={gate.status} tone={gate.tone} />
            </div>
            <div className="text-sm text-[#AFC4DA]">Acme Financial · Proposal version 3</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
