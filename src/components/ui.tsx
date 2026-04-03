import { clsx } from 'clsx';
import type { StatusTone } from '@/types/domain';

const tones: Record<StatusTone, string> = {
  success: 'border-[#20D39B]/30 bg-[#20D39B]/15 text-[#20D39B]',
  warning: 'border-[#FFB54D]/30 bg-[#FFB54D]/15 text-[#FFB54D]',
  danger: 'border-[#FF6B7A]/30 bg-[#FF6B7A]/15 text-[#FF6B7A]',
  info: 'border-[#66A8FF]/30 bg-[#66A8FF]/15 text-[#66A8FF]',
  pending: 'border-[#A38BFF]/30 bg-[#A38BFF]/15 text-[#A38BFF]',
};

export function Card({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[20px] border border-white/10 bg-[#0C1728]/90 p-5 shadow-2xl">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-[#EAF4FF]">{title}</h2>
        {subtitle ? <p className="mt-1 text-sm text-[#AFC4DA]">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function StatusChip({ label, tone }: { label: string; tone: StatusTone }) {
  return <span className={clsx('inline-flex rounded-full border px-2.5 py-1 text-xs font-medium', tones[tone])}>{label}</span>;
}

export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm">
      <span className="text-[#AFC4DA]">{label}</span>
      <span className="text-[#EAF4FF]">{value}</span>
    </div>
  );
}
