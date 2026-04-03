import { Badge, Button, Page, Panel, SkeletonBlock } from '../components/ui';
import { intakePrompts } from '../data/mock';
import { renderStaticState, useDemoState } from './helpers';

const uploads = [
  { name: 'Northstar_RFP_v3.pdf', status: 'Uploaded', tone: 'success' as const },
  { name: 'Discovery_QA_sheet.xlsx', status: 'Parsing', tone: 'info' as const },
  { name: 'Legacy_proposal_reference.pptx', status: 'Ready', tone: 'accent' as const },
];

export function IntakePage() {
  const { state, controls } = useDemoState();
  const staticState = renderStaticState(state, {
    loading: (
      <div className="grid gap-4 xl:grid-cols-[1.35fr,0.9fr]">
        <Panel><SkeletonBlock className="h-[420px] w-full" /></Panel>
        <Panel><SkeletonBlock className="h-[420px] w-full" /></Panel>
      </div>
    ),
    emptyTitle: 'Start a new collateral intake',
    emptyBody: 'This screen becomes the first-use guided experience when no conversation or uploaded context exists yet.',
    errorTitle: 'Intake assistant unavailable',
    errorBody: 'This simulates an orchestration dependency failure. Recovery guidance and a retry path would appear here.',
  });

  if (staticState) {
    return <Page title="New Collateral Intake" subtitle="Low-friction conversational intake with extracted fields and upload handling." actions={controls}>{staticState}</Page>;
  }

  return (
    <Page title="New Collateral Intake" subtitle="Low-friction conversational intake with extracted fields and upload handling." actions={controls}>
      <div className="grid gap-4 xl:grid-cols-[1.35fr,0.9fr]">
        <Panel title="Conversation" eyebrow="AM request">
          <div className="space-y-4">
            <div className="rounded-[20px] border border-line/70 bg-shell/70 p-4">
              <p className="text-sm text-muted">
                Create a proposal package for Northstar Bank using the RFP and discovery transcript. We need a clear operating model,
                pricing assumptions, and a premium internal narrative.
              </p>
            </div>
            <div className="rounded-[20px] border border-accent/30 bg-accent/10 p-4">
              <p className="text-sm text-ink">
                Missing inputs detected: preferred delivery timeline, target reviewers, and whether commercial estimation should be exported separately.
              </p>
            </div>
            <div className="grid gap-2">
              {intakePrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="rounded-2xl border border-line/70 bg-shell px-4 py-3 text-left text-sm text-muted transition hover:border-accent/40 hover:text-ink"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </Panel>
        <div className="space-y-4">
          <Panel title="Extracted fields" eyebrow="Structured context">
            <div className="grid gap-3">
              {[
                ['Client', 'Northstar Bank'],
                ['Collateral type', 'Technical proposal'],
                ['Stage', 'Stage 3'],
                ['Meeting source', 'MeetMinds++ transcript linked'],
                ['Format', 'DOCX with JSON canonical draft'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[18px] border border-line/70 bg-shell/70 p-3">
                  <p className="text-xs uppercase tracking-[0.16em] text-faint">{label}</p>
                  <p className="mt-1 text-sm text-ink">{value}</p>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Uploads" eyebrow="Source files">
            <div className="space-y-3">
              {uploads.map((upload) => (
                <div key={upload.name} className="flex items-center justify-between rounded-[18px] border border-line/70 bg-shell/70 p-3">
                  <div>
                    <p className="text-sm font-medium text-ink">{upload.name}</p>
                    <p className="text-xs text-faint">Validated type and checksum</p>
                  </div>
                  <Badge tone={upload.tone}>{upload.status}</Badge>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button tone="secondary">Upload more files</Button>
            </div>
          </Panel>
        </div>
      </div>
    </Page>
  );
}
