import { ActivityTimeline } from '../components/timeline';
import { Badge, Button, Metric, Page, Panel, SkeletonBlock } from '../components/ui';
import { engagements, statCards, timeline } from '../data/mock';
import { renderStaticState, useDemoState } from './helpers';

export function DashboardPage() {
  const { state, controls } = useDemoState();
  const staticState = renderStaticState(state, {
    loading: (
      <div className="grid gap-4 xl:grid-cols-[1.4fr,1fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <Panel key={index}>
              <SkeletonBlock className="h-4 w-28" />
              <SkeletonBlock className="mt-4 h-10 w-20" />
              <SkeletonBlock className="mt-4 h-8 w-32" />
            </Panel>
          ))}
        </div>
        <Panel>
          <SkeletonBlock className="h-72 w-full" />
        </Panel>
      </div>
    ),
    emptyTitle: 'No active engagements yet',
    emptyBody: 'Once AMs start intake flows, pipeline volume, approvals, blockers, and activity will appear here.',
    errorTitle: 'Dashboard feed unavailable',
    errorBody: 'Prototype is simulating a failed orchestration summary request. Retry would rehydrate metrics, blocker feed, and approval urgency.',
  });

  if (staticState) {
    return (
      <Page title="Dashboard" subtitle="Operational landing page for the presales pipeline, blockers, and work that needs immediate action." actions={controls}>
        {staticState}
      </Page>
    );
  }

  return (
    <Page title="Dashboard" subtitle="Operational landing page for the presales pipeline, blockers, and work that needs immediate action." actions={controls}>
      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {statCards.map((card) => (
          <Metric key={card.label} {...card} />
        ))}
      </div>
      <div className="grid gap-4 2xl:grid-cols-[1.5fr,1fr]">
        <div className="space-y-4">
          <Panel title="Engagement pipeline" eyebrow="Live queue">
            <div className="grid gap-4 lg:grid-cols-2">
              {engagements.slice(0, 4).map((engagement) => (
                <div key={engagement.id} className="rounded-[20px] border border-line/70 bg-shell/70 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs text-faint">{engagement.code}</p>
                      <h3 className="mt-2 text-base font-semibold text-ink">{engagement.client}</h3>
                    </div>
                    <Badge tone={engagement.statusTone}>{engagement.stage}</Badge>
                  </div>
                  <p className="mt-3 text-sm text-muted">{engagement.opportunity}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge tone={engagement.statusTone}>{engagement.status}</Badge>
                    <Badge tone="neutral">{engagement.nextMilestone}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
          <ActivityTimeline items={timeline} />
        </div>
        <div className="space-y-4">
          <Panel title="Urgent blockers" eyebrow="Action required">
            <div className="space-y-3">
              {engagements.flatMap((engagement) =>
                engagement.blockers.map((blocker) => (
                  <div key={`${engagement.id}-${blocker}`} className="rounded-[20px] border border-warning/40 bg-warning/10 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-ink">{engagement.client}</p>
                      <Badge tone="warning">{engagement.lastActivity}</Badge>
                    </div>
                    <p className="mt-2 text-sm text-muted">{blocker}</p>
                  </div>
                )),
              )}
            </div>
          </Panel>
          <Panel title="Quick actions" eyebrow="Shortcuts">
            <div className="grid gap-3">
              <Button>Start new intake</Button>
              <Button tone="secondary">Open approvals inbox</Button>
              <Button tone="ghost">Review version diff</Button>
            </div>
          </Panel>
        </div>
      </div>
    </Page>
  );
}
