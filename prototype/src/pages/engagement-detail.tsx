import { ActivityTimeline } from '../components/timeline';
import { Badge, Page, Panel, SkeletonBlock } from '../components/ui';
import { artifactSections, engagements, timeline } from '../data/mock';
import { renderStaticState, useDemoState } from './helpers';

export function EngagementDetailPage() {
  const engagement = engagements[0];
  const { state, controls } = useDemoState();
  const staticState = renderStaticState(state, {
    loading: (
      <div className="grid gap-4 xl:grid-cols-[1.35fr,1fr]">
        <Panel><SkeletonBlock className="h-48 w-full" /></Panel>
        <Panel><SkeletonBlock className="h-48 w-full" /></Panel>
      </div>
    ),
    emptyTitle: 'No artifacts yet',
    emptyBody: 'The engagement exists but nothing has been generated. Use the intake route to start the first collateral request.',
    errorTitle: 'Engagement detail unavailable',
    errorBody: 'This simulates a failed detail query. In the product, summary cards, gate tracker, and activity feed would be retryable independently.',
  });

  if (staticState) {
    return (
      <Page
        title="Engagement Detail"
        subtitle="Single engagement control tower with stage status, artifacts, approvals, blockers, and context carry-forward."
        actions={controls}
      >
        {staticState}
      </Page>
    );
  }

  return (
    <Page
      title={`${engagement.client} Engagement`}
      subtitle={`${engagement.code} • ${engagement.opportunity}`}
      actions={controls}
    >
      <div className="grid gap-4 xl:grid-cols-[1.5fr,1fr]">
        <div className="space-y-4">
          <Panel title="Control tower" eyebrow="Overview">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[20px] border border-line/70 bg-shell/70 p-4">
                <p className="text-sm text-muted">Current stage</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tone="accent">{engagement.stage}</Badge>
                  <Badge tone={engagement.statusTone}>{engagement.status}</Badge>
                </div>
              </div>
              <div className="rounded-[20px] border border-line/70 bg-shell/70 p-4">
                <p className="text-sm text-muted">Current artifact</p>
                <p className="mt-3 text-base font-semibold text-ink">{engagement.artifactTitle}</p>
                <p className="mt-1 text-sm text-muted">{engagement.nextMilestone}</p>
              </div>
              <div className="rounded-[20px] border border-line/70 bg-shell/70 p-4">
                <p className="text-sm text-muted">Health</p>
                <p className="mt-3 text-base font-semibold text-ink">{engagement.health}</p>
                <p className="mt-1 text-sm text-muted">{engagement.summary}</p>
              </div>
              <div className="rounded-[20px] border border-line/70 bg-shell/70 p-4">
                <p className="text-sm text-muted">Team</p>
                <p className="mt-3 text-base font-semibold text-ink">{engagement.owner}</p>
                <p className="mt-1 text-sm text-muted">DM: {engagement.deliveryManager}</p>
              </div>
            </div>
          </Panel>
          <Panel title="Artifact workspace" eyebrow="In-flight sections">
            <div className="space-y-3">
              {artifactSections.map((section) => (
                <div key={section.id} className="rounded-[20px] border border-line/70 bg-shell/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-base font-semibold text-ink">{section.label}</h3>
                    <div className="flex flex-wrap gap-2">
                      <Badge tone="info">{section.score}</Badge>
                      <Badge tone={section.status.includes('Needs') ? 'warning' : 'success'}>{section.status}</Badge>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-muted">{section.summary}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
        <div className="space-y-4">
          <Panel title="Blockers" eyebrow="Immediate attention">
            <div className="space-y-3">
              {engagement.blockers.map((blocker) => (
                <div key={blocker} className="rounded-[20px] border border-warning/40 bg-warning/10 p-4 text-sm text-muted">
                  {blocker}
                </div>
              ))}
            </div>
          </Panel>
          <ActivityTimeline items={timeline} />
        </div>
      </div>
    </Page>
  );
}
