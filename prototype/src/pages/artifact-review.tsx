import { Badge, Button, Page, Panel, SkeletonBlock } from '../components/ui';
import { artifactSections } from '../data/mock';
import { renderStaticState, useDemoState } from './helpers';

export function ArtifactReviewPage() {
  const { state, controls } = useDemoState();
  const staticState = renderStaticState(state, {
    loading: (
      <div className="grid gap-4 xl:grid-cols-[220px,1fr,320px]">
        <Panel><SkeletonBlock className="h-[560px] w-full" /></Panel>
        <Panel><SkeletonBlock className="h-[560px] w-full" /></Panel>
        <Panel><SkeletonBlock className="h-[560px] w-full" /></Panel>
      </div>
    ),
    emptyTitle: 'No draft artifact yet',
    emptyBody: 'Once generation completes, sections, comments, and compliance signals would appear here.',
    errorTitle: 'Artifact review failed to render',
    errorBody: 'This simulates a version retrieval problem. The real app should preserve section navigation and comment history independently where possible.',
  });

  if (staticState) {
    return <Page title="Artifact Review" subtitle="Section-by-section review workspace with compliance cues and revision controls." actions={controls}>{staticState}</Page>;
  }

  return (
    <Page title="Artifact Review" subtitle="Section-by-section review workspace with compliance cues and revision controls." actions={controls}>
      <div className="grid gap-4 xl:grid-cols-[220px,1fr,320px]">
        <Panel title="Sections" eyebrow="Navigator">
          <div className="space-y-2">
            {artifactSections.map((section, index) => (
              <div key={section.id} className={`rounded-2xl border px-4 py-3 ${index === 0 ? 'border-accent/40 bg-accent/10' : 'border-line/70 bg-shell/70'}`}>
                <p className="text-sm font-medium text-ink">{section.label}</p>
                <p className="mt-1 text-xs text-faint">{section.comments} comments</p>
              </div>
            ))}
          </div>
        </Panel>
        <div className="space-y-4">
          {artifactSections.map((section) => (
            <Panel key={section.id} title={section.label} eyebrow={section.owner} action={<Badge tone="info">{section.score}</Badge>}>
              <p className="text-sm leading-7 text-muted">{section.excerpt}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge tone={section.status.includes('Needs') ? 'warning' : 'success'}>{section.status}</Badge>
                <Badge tone="neutral">Comments: {section.comments}</Badge>
              </div>
              <div className="mt-4 rounded-[18px] border border-line/70 bg-shell/70 p-4">
                <p className="text-sm text-muted">
                  Reviewer note: tighten ownership model for implementation governance and make the observability dependency explicit in Wave 1.
                </p>
              </div>
            </Panel>
          ))}
        </div>
        <div className="space-y-4">
          <Panel title="Gate readiness" eyebrow="Compliance">
            <div className="space-y-3">
              <div className="rounded-[18px] border border-success/40 bg-success/10 p-4">
                <p className="text-sm font-semibold text-ink">Storyline gate</p>
                <p className="mt-1 text-sm text-muted">Approved with feedback</p>
              </div>
              <div className="rounded-[18px] border border-warning/40 bg-warning/10 p-4">
                <p className="text-sm font-semibold text-ink">Pricing gate</p>
                <p className="mt-1 text-sm text-muted">Variance warning requires reviewer attention</p>
              </div>
            </div>
          </Panel>
          <Panel title="Actions" eyebrow="Revision controls">
            <div className="grid gap-3">
              <Button>Request targeted revision</Button>
              <Button tone="secondary">Send to reviewers</Button>
              <Button tone="ghost">Export preview</Button>
            </div>
          </Panel>
        </div>
      </div>
    </Page>
  );
}
