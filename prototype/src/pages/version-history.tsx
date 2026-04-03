import { Badge, Page, Panel, SkeletonBlock } from '../components/ui';
import { diffs, versions } from '../data/mock';
import { renderStaticState, useDemoState } from './helpers';

export function VersionHistoryPage() {
  const { state, controls } = useDemoState();
  const staticState = renderStaticState(state, {
    loading: (
      <div className="grid gap-4 xl:grid-cols-[320px,1fr]">
        <Panel><SkeletonBlock className="h-[520px] w-full" /></Panel>
        <Panel><SkeletonBlock className="h-[520px] w-full" /></Panel>
      </div>
    ),
    emptyTitle: 'No previous version available',
    emptyBody: 'Diff view becomes available after the artifact has at least two stored versions.',
    errorTitle: 'Diff engine unavailable',
    errorBody: 'This simulates a failed diff generation job. The production app would preserve version metadata and impact summaries even when semantic diffing fails.',
  });

  if (staticState) {
    return <Page title="Version History / Diff" subtitle="Compare versions, understand impact, and surface approval invalidations." actions={controls}>{staticState}</Page>;
  }

  return (
    <Page title="Version History / Diff" subtitle="Compare versions, understand impact, and surface approval invalidations." actions={controls}>
      <div className="grid gap-4 xl:grid-cols-[320px,1fr]">
        <Panel title="Version timeline" eyebrow="Immutable history">
          <div className="space-y-3">
            {versions.map((version, index) => (
              <div key={version.id} className={`rounded-[20px] border p-4 ${index === 0 ? 'border-accent/40 bg-accent/10' : 'border-line/70 bg-shell/70'}`}>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-base font-semibold text-ink">{version.version}</p>
                  <Badge tone={index === 0 ? 'accent' : 'neutral'}>{version.createdAt}</Badge>
                </div>
                <p className="mt-2 text-sm text-muted">{version.reason}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-faint">{version.createdBy}</p>
              </div>
            ))}
          </div>
        </Panel>
        <div className="space-y-4">
          <Panel title="Impact summary" eyebrow="Approval invalidation">
            <div className="flex flex-wrap gap-2">
              <Badge tone="warning">Gate 3 invalidated</Badge>
              <Badge tone="success">Storyline gate preserved</Badge>
              <Badge tone="info">2 sections changed</Badge>
            </div>
          </Panel>
          <div className="grid gap-4 lg:grid-cols-2">
            {diffs.map((diff) => (
              <Panel key={diff.id} title={diff.label} eyebrow={diff.impact}>
                <div className="grid gap-3">
                  <div className="rounded-[18px] border border-danger/20 bg-shell/70 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-faint">Before</p>
                    <p className="mt-2 text-sm leading-6 text-muted">{diff.before}</p>
                  </div>
                  <div className="rounded-[18px] border border-success/20 bg-shell/70 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-faint">After</p>
                    <p className="mt-2 text-sm leading-6 text-muted">{diff.after}</p>
                  </div>
                </div>
              </Panel>
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
}
