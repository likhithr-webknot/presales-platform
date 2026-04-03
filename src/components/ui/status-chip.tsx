import type { StatusTone } from '@/src/types/domain';

const toneClasses: Record<StatusTone, string> = {
  success: 'border-success/30 bg-success/15 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning',
  danger: 'border-danger/30 bg-danger/15 text-danger',
  info: 'border-info/30 bg-info/15 text-info',
  pending: 'border-pending/30 bg-pending/15 text-pending',
};

export function StatusChip({ label, tone }: { label: string; tone: StatusTone }) {
  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${toneClasses[tone]}`}>{label}</span>;
}
