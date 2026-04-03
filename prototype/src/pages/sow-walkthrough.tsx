import { Badge, Button, Page, Panel, SkeletonBlock } from '../components/ui';
import { renderStaticState, useDemoState } from './helpers';

const sections = [
  { label: 'Scope and objectives', status: 'Approved', tone: 'success' as const },
  { label: 'Delivery model', status: 'Approved', tone: 'success' as const },
  { label: 'Commercial assumptions', status: 'Needs DM note', tone: 'warning' as const },
  { label: 'Liabilities and exclusions', status: 'In review', tone: 'accent' as const },
];

export function SowWalkthroughPage() {
  const { state, controls } = useDemoState();
  const staticState = renderStaticState(state, {
    loading: (
      <div className="grid gap-4 xl:grid-cols-[280px,1fr,320px]">
        <Panel><SkeletonBlock className="h-[560px] w-full" /></Panel>
        <Panel><SkeletonBlock className="h-[560px] w-full" /></Panel>
        <Panel><SkeletonBlock className="h-[560px] w-full" /></Panel>
      </div>
    ),
    emptyTitle: 'No active SOW walkthrough',
    emptyBody: 'This view becomes active once an approved proposal baseline is promoted into Stage 5.',
    errorTitle: 'SOW walkthrough unavailable',
    errorBody: 'This simulates a failed Stage 5 retrieval. Section progress and dual-approval state would be restored on retry.',
  });

  if (staticState) {
    return <Page title="SOW Walkthrough" subtitle="Section-by-section AM and DM review with dual approval tracking." actions={controls}>{staticState}</Page>;
  }

  return (
    <Page title="SOW Walkthrough" subtitle="Section-by-section AM and DM review with dual approval tracking." actions={controls}>
      <div className="grid gap-4 xl:grid-cols-[280px,1fr,320px]">
        <Panel title="Sections" eyebrow="Progress">
          <div className="space-y-3">
            {sections.map((section, index) => (
              <div key={section.label} className={`rounded-[20px] border p-4 ${index === 2 ? 'border-warning/40 bg-warning/10' : 'border-line/70 bg-shell/70'}`}>
                <p className="text-sm font-medium text-ink">{section.label}</p>
                <div className="mt-2">
                  <Badge tone={section.tone}>{section.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Current section" eyebrow="Commercial assumptions">
          <div className="space-y-4">
            <p className="text-sm leading-7 text-muted">
              Commercial assumptions lock the staffing mix, wave sequencing, client dependencies, and cost exclusions that govern the proposed SOW. DM
              requested one clarification on liability boundaries before final signoff.
            </p>
            <div className="rounded-[18px] border border-line/70 bg-shell/70 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-faint">Comment thread</p>
              <p className="mt-2 text-sm text-muted">
                DM note: confirm whether hypercare support remains included for two weeks post go-live and ensure that liability exclusions reflect that
                scope.
              </p>
            </div>
          </div>
        </Panel>
        <Panel title="Approval tracker" eyebrow="AM + DM">
          <div className="space-y-4">
            <Badge tone="success">AM ready</Badge>
            <Badge tone="warning">DM comment pending</Badge>
            <div className="grid gap-3">
              <Button>Approve section</Button>
              <Button tone="secondary">Request revision</Button>
              <Button tone="ghost">Open prior version</Button>
            </div>
          </div>
        </Panel>
      </div>
    </Page>
  );
}
