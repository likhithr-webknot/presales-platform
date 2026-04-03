import type { TimelineItem } from '../data/mock';
import { Badge, Panel } from './ui';

export function ActivityTimeline({ items }: { items: TimelineItem[] }) {
  return (
    <Panel title="Recent activity" eyebrow="Audit trail">
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="relative pl-6">
            <div className="absolute left-0 top-1 h-full w-px bg-line/80" />
            <div className="absolute left-[-5px] top-1 h-3 w-3 rounded-full bg-accent shadow-glow" />
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-ink">{item.title}</p>
              <Badge tone={item.tone}>{item.time}</Badge>
            </div>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-faint">{item.actor}</p>
            <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}
