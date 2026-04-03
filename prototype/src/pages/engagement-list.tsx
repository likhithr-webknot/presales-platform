import { DataTable, LoadingTable, MobileCards } from '../components/tables';
import { Badge, Page } from '../components/ui';
import { engagements } from '../data/mock';
import { renderStaticState, useDemoState } from './helpers';

export function EngagementListPage() {
  const { state, controls } = useDemoState();
  const staticState = renderStaticState(state, {
    loading: <LoadingTable />,
    emptyTitle: 'No matching engagements',
    emptyBody: 'Adjust stage, owner, or status filters to widen the search. In production this list would support saved filters and recent views.',
    errorTitle: 'Engagement list failed to load',
    errorBody: 'This simulates a fetch failure for the engagement index. Retry would restore table and mobile card views.',
  });

  if (staticState) {
    return <Page title="Engagement List" subtitle="Search, filter, and triage all presales engagements." actions={controls}>{staticState}</Page>;
  }

  return (
    <Page title="Engagement List" subtitle="Search, filter, and triage all presales engagements." actions={controls}>
      <div className="flex flex-wrap gap-2">
        <Badge tone="neutral">Search: Northstar</Badge>
        <Badge tone="neutral">Stage: all active</Badge>
        <Badge tone="neutral">Owner: team-wide</Badge>
      </div>
      <DataTable
        columns={['Client', 'Opportunity', 'Stage', 'Status', 'Owner', 'Approvals', 'Last activity']}
        rows={engagements.map((engagement) => [
          <div key={`${engagement.id}-client`}>
            <p className="font-semibold text-ink">{engagement.client}</p>
            <p className="font-mono text-xs text-faint">{engagement.code}</p>
          </div>,
          <div key={`${engagement.id}-opportunity`}>
            <p className="text-ink">{engagement.opportunity}</p>
            <p className="mt-1 text-xs text-faint">{engagement.industry}</p>
          </div>,
          <Badge key={`${engagement.id}-stage`} tone="accent">{engagement.stage}</Badge>,
          <Badge key={`${engagement.id}-status`} tone={engagement.statusTone}>{engagement.status}</Badge>,
          <div key={`${engagement.id}-owner`}>
            <p className="text-ink">{engagement.owner}</p>
            <p className="mt-1 text-xs text-faint">{engagement.deliveryManager}</p>
          </div>,
          <span key={`${engagement.id}-approvals`}>{engagement.approvalsPending}</span>,
          <span key={`${engagement.id}-activity`}>{engagement.lastActivity}</span>,
        ])}
      />
      <MobileCards
        items={engagements.map((engagement) => ({
          id: engagement.id,
          title: engagement.client,
          subtitle: engagement.opportunity,
          tone: engagement.statusTone,
          meta: [engagement.code, engagement.stage, engagement.status, `Owner: ${engagement.owner}`],
        }))}
      />
    </Page>
  );
}
