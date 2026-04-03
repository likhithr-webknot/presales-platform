import { Badge, Button, Page, Panel, SkeletonBlock } from '../components/ui';
import { reviewerChecklist } from '../data/mock';
import { renderStaticState, useDemoState } from './helpers';

export function ReviewerViewPage() {
  const { state, controls } = useDemoState();
  const staticState = renderStaticState(state, {
    loading: (
      <div className="grid gap-4 xl:grid-cols-[1.25fr,360px]">
        <Panel><SkeletonBlock className="h-[520px] w-full" /></Panel>
        <Panel><SkeletonBlock className="h-[520px] w-full" /></Panel>
      </div>
    ),
    emptyTitle: 'No assigned review item',
    emptyBody: 'Focused reviewer mode appears only when a gate decision is assigned to the current user.',
    errorTitle: 'Reviewer page unavailable',
    errorBody: 'This simulates a failed review-item lookup. Decision context and checklist would be reloaded on retry.',
  });

  if (staticState) {
    return <Page title="Reviewer View" subtitle="Focused gate decision surface with artifact summary, review checklist, and decision controls." actions={controls}>{staticState}</Page>;
  }

  return (
    <Page title="Reviewer View" subtitle="Focused gate decision surface with artifact summary, review checklist, and decision controls." actions={controls}>
      <div className="grid gap-4 xl:grid-cols-[1.25fr,360px]">
        <Panel title="Review context" eyebrow="Northstar Bank • Gate 3">
          <div className="space-y-4">
            <div className="rounded-[20px] border border-line/70 bg-shell/70 p-4">
              <p className="text-sm text-muted">
                Proposal pricing assumptions were revised after compliance scoring flagged omitted regression coverage. Review only the changed commercial
                sections and confirm estimate integrity.
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {reviewerChecklist.map((item) => (
                <div key={item} className="rounded-[18px] border border-line/70 bg-shell/70 p-4 text-sm text-muted">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Panel>
        <Panel title="Decision panel" eyebrow="Review action">
          <div className="space-y-4">
            <Badge tone="warning">Due today 16:30</Badge>
            <div className="rounded-[18px] border border-line/70 bg-shell/70 p-4">
              <p className="text-sm text-muted">Reviewer note</p>
              <p className="mt-2 text-sm text-ink">Commercial uplift is justified if Wave 2 QA staffing remains explicit in the appendix and delivery plan.</p>
            </div>
            <div className="grid gap-3">
              <Button>Approve</Button>
              <Button tone="secondary">Approve with feedback</Button>
              <Button tone="ghost">Reject</Button>
            </div>
          </div>
        </Panel>
      </div>
    </Page>
  );
}
