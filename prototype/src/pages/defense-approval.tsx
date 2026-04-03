import { Badge, Button, Page, Panel, SkeletonBlock } from '../components/ui';
import { renderStaticState, useDemoState } from './helpers';

export function DefenseApprovalPage() {
  const { state, controls } = useDemoState();
  const staticState = renderStaticState(state, {
    loading: (
      <div className="grid gap-4 xl:grid-cols-[1.1fr,380px]">
        <Panel><SkeletonBlock className="h-[480px] w-full" /></Panel>
        <Panel><SkeletonBlock className="h-[480px] w-full" /></Panel>
      </div>
    ),
    emptyTitle: 'No defense deck pending',
    emptyBody: 'Sales Head mode only appears when a defense artifact is ready for executive approval.',
    errorTitle: 'Defense approval context failed',
    errorBody: 'This simulates a failed executive approval payload. Deck summary and objection pack would be retryable.',
  });

  if (staticState) {
    return <Page title="Defense Approval View" subtitle="Executive review surface for final defense deck signoff." actions={controls}>{staticState}</Page>;
  }

  return (
    <Page title="Defense Approval View" subtitle="Executive review surface for final defense deck signoff." actions={controls}>
      <div className="grid gap-4 xl:grid-cols-[1.1fr,380px]">
        <Panel title="Deck readiness" eyebrow="Aurora Health">
          <div className="space-y-4">
            <div className="rounded-[20px] border border-line/70 bg-shell/70 p-4">
              <p className="text-sm text-muted">
                Defense deck is built from the approved proposal baseline, condensed to a 12-slide executive structure with objection handling for
                implementation risk, ROI timing, and change management.
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                ['Slides', '12'],
                ['Key objections', '6'],
                ['Readiness score', '94/100'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[18px] border border-line/70 bg-shell/70 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-faint">{label}</p>
                  <p className="mt-2 text-lg font-semibold text-ink">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </Panel>
        <Panel title="Executive actions" eyebrow="Decision">
          <div className="space-y-4">
            <Badge tone="accent">Ready for Sales Head decision</Badge>
            <div className="rounded-[18px] border border-line/70 bg-shell/70 p-4">
              <p className="text-sm font-semibold text-ink">Likely objection</p>
              <p className="mt-2 text-sm text-muted">Can Webknot mobilize governance and delivery within the proposed timeline without increasing delivery risk?</p>
            </div>
            <div className="grid gap-3">
              <Button>Approve defense deck</Button>
              <Button tone="secondary">Approve with notes</Button>
              <Button tone="ghost">Reject and reopen</Button>
            </div>
          </div>
        </Panel>
      </div>
    </Page>
  );
}
