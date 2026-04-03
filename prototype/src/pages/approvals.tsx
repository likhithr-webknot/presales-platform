import { DataTable, LoadingTable, MobileCards } from '../components/tables';
import { Badge, Page, Panel } from '../components/ui';
import { approvals } from '../data/mock';
import { renderStaticState, useDemoState } from './helpers';

export function ApprovalsPage() {
  const { state, controls } = useDemoState();
  const staticState = renderStaticState(state, {
    loading: <LoadingTable />,
    emptyTitle: 'No approval requests assigned',
    emptyBody: 'When the queue is clear, reviewer and approver assignments will disappear from this inbox.',
    errorTitle: 'Approvals inbox unavailable',
    errorBody: 'This simulates a failed approval feed request. Retry would restore assignments, due dates, and queue status.',
  });

  if (staticState) {
    return <Page title="Approvals Inbox" subtitle="Personal work queue for reviewers, AMs, DMs, and leadership approvers." actions={controls}>{staticState}</Page>;
  }

  return (
    <Page title="Approvals Inbox" subtitle="Personal work queue for reviewers, AMs, DMs, and leadership approvers." actions={controls}>
      <Panel title="Queue summary" eyebrow="Today">
        <div className="flex flex-wrap gap-2">
          <Badge tone="warning">1 overdue</Badge>
          <Badge tone="accent">1 executive decision pending</Badge>
          <Badge tone="success">4 approvals closed today</Badge>
        </div>
      </Panel>
      <DataTable
        columns={['Item', 'Engagement', 'Gate', 'Assignee', 'Due', 'Status']}
        rows={approvals.map((item) => [
          <div key={`${item.id}-title`}>
            <p className="font-semibold text-ink">{item.title}</p>
            <p className="mt-1 text-xs text-faint">{item.notes}</p>
          </div>,
          <div key={`${item.id}-engagement`}>
            <p className="text-ink">{item.client}</p>
            <p className="mt-1 font-mono text-xs text-faint">{item.engagementCode}</p>
          </div>,
          <Badge key={`${item.id}-gate`} tone="accent">{item.gate}</Badge>,
          <span key={`${item.id}-assignee`} className="text-ink">{item.assignee}</span>,
          <span key={`${item.id}-due`}>{item.due}</span>,
          <Badge key={`${item.id}-status`} tone={item.tone}>{item.status}</Badge>,
        ])}
      />
      <MobileCards
        items={approvals.map((item) => ({
          id: item.id,
          title: item.title,
          subtitle: `${item.client} • ${item.engagementCode}`,
          tone: item.tone,
          meta: [item.gate, item.assignee, item.due, item.status],
        }))}
      />
    </Page>
  );
}
