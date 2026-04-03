import type { StatusTone } from '@/src/types/domain';
import { StatusChip } from '@/src/components/ui/status-chip';

export function InfoRow({ label, value, tone = 'info' }: { label: string; value: string; tone?: StatusTone }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/8 bg-surface-2 px-4 py-3">
      <span className="text-sm text-text-secondary">{label}</span>
      <StatusChip label={value} tone={tone} />
    </div>
  );
}
