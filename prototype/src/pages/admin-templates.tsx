import { DataTable, LoadingTable, MobileCards } from '../components/tables';
import { Badge, Page, Panel } from '../components/ui';
import { templates } from '../data/mock';
import { renderStaticState, useDemoState } from './helpers';

export function AdminTemplatesPage() {
  const { state, controls } = useDemoState();
  const staticState = renderStaticState(state, {
    loading: <LoadingTable />,
    emptyTitle: 'No templates configured',
    emptyBody: 'Admin template inventory, provider metadata, and workflow policies would appear here once configured.',
    errorTitle: 'Admin config unavailable',
    errorBody: 'This simulates a failed configuration fetch. In the real app, secrets would stay hidden and only metadata would be shown here.',
  });

  if (staticState) {
    return <Page title="Admin / Templates" subtitle="Operational configuration surface for templates, provider toggles, and integration health." actions={controls}>{staticState}</Page>;
  }

  return (
    <Page title="Admin / Templates" subtitle="Operational configuration surface for templates, provider toggles, and integration health." actions={controls}>
      <div className="grid gap-4 xl:grid-cols-[1.2fr,0.8fr]">
        <div className="space-y-4">
          <DataTable
            columns={['Template', 'Channel', 'Version', 'Owner', 'Status', 'Updated']}
            rows={templates.map((template) => [
              <span key={`${template.id}-name`} className="font-semibold text-ink">{template.name}</span>,
              <span key={`${template.id}-channel`}>{template.channel}</span>,
              <Badge key={`${template.id}-version`} tone="neutral">{template.version}</Badge>,
              <span key={`${template.id}-owner`}>{template.owner}</span>,
              <Badge key={`${template.id}-status`} tone={template.tone}>{template.status}</Badge>,
              <span key={`${template.id}-updated`}>{template.lastUpdated}</span>,
            ])}
          />
          <MobileCards
            items={templates.map((template) => ({
              id: template.id,
              title: template.name,
              subtitle: `${template.channel} • ${template.version}`,
              tone: template.tone,
              meta: [template.owner, template.status, template.lastUpdated],
            }))}
          />
        </div>
        <div className="space-y-4">
          <Panel title="Provider posture" eyebrow="Metadata only">
            <div className="space-y-3">
              <div className="rounded-[18px] border border-success/40 bg-success/10 p-4">
                <p className="text-sm font-semibold text-ink">LLM providers</p>
                <p className="mt-1 text-sm text-muted">3 configured, 2 active for scoring, 1 reserved for fallback.</p>
              </div>
              <div className="rounded-[18px] border border-accent/40 bg-accent/10 p-4">
                <p className="text-sm font-semibold text-ink">MeetMinds++</p>
                <p className="mt-1 text-sm text-muted">Adapter healthy. Last transcript normalization: 14 minutes ago.</p>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </Page>
  );
}
