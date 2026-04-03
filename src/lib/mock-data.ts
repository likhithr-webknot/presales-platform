import type { EngagementDetail, EngagementSummary, IntakeViewModel, SessionUser } from '@/types/domain';

export const mockSession: SessionUser = {
  id: 'usr-rahul',
  fullName: 'Rahul Sharma',
  email: 'rahul@webknot.com',
  role: 'am',
};

export const engagementSummaries: EngagementSummary[] = [
  {
    id: 'acme-payments-modernization',
    engagementCode: 'PO-2026-0042',
    clientName: 'Acme Financial',
    opportunityTitle: 'Payments Platform Modernization',
    currentStage: 'stage_3_proposal',
    status: 'awaiting_review',
    blockerSummary: 'Waiting on pricing approval',
    lastActivityAt: '18m ago',
    ownerName: 'Rahul S.',
  },
  {
    id: 'nova-retail-intelligence',
    engagementCode: 'PO-2026-0041',
    clientName: 'Nova Retail Group',
    opportunityTitle: 'Retail Intelligence Operating Model',
    currentStage: 'stage_2_post_discovery',
    status: 'active',
    blockerSummary: null,
    lastActivityAt: '54m ago',
    ownerName: 'Aditi K.',
  },
  {
    id: 'cenomi-defense-pack',
    engagementCode: 'PO-2026-0038',
    clientName: 'Cenomi',
    opportunityTitle: 'Proposal Defense Pack',
    currentStage: 'stage_4_defense',
    status: 'awaiting_review',
    blockerSummary: 'Sales Head decision pending',
    lastActivityAt: '2h ago',
    ownerName: 'Karan D.',
  },
];

export const engagementDetails: Record<string, EngagementDetail> = {
  'acme-payments-modernization': {
    ...engagementSummaries[0],
    opportunitySummary: 'Proposal for a phased modernization covering platform core, integrations, and governance.',
    industry: 'Fintech',
    nextAction: 'Open Gate 3 once finance notes are incorporated.',
    metrics: [
      { label: 'Current stage', value: 'Proposal', tone: 'pending' },
      { label: 'Pending approvals', value: '2', tone: 'warning' },
      { label: 'Latest artifact', value: 'Proposal v3', tone: 'info' },
      { label: 'Blockers', value: '1 active', tone: 'danger' },
    ],
    artifacts: [
      { id: 'a1', title: 'Proposal v3', updatedAt: '1h ago', status: 'Draft' },
      { id: 'a2', title: 'Pricing matrix v2', updatedAt: '2h ago', status: 'In review' },
      { id: 'a3', title: 'Compliance scorecard v1', updatedAt: '3h ago', status: 'Ready' },
    ],
    gates: [
      { id: 'g1', name: 'Gate 1 — Storyline', status: 'Approved', tone: 'success' },
      { id: 'g2', name: 'Gate 2 — Technical solution', status: 'Approved with feedback', tone: 'success' },
      { id: 'g3', name: 'Gate 3 — Pricing', status: 'Pending finance review', tone: 'warning' },
    ],
    activity: [
      { id: 'act-1', actor: 'System', text: 'Compliance scoring finished for Acme proposal', time: '12m ago', tone: 'info' },
      { id: 'act-2', actor: 'Rahul S.', text: 'Requested pricing assumptions revision', time: '21m ago', tone: 'warning' },
      { id: 'act-3', actor: 'Reviewer', text: 'Approved Gate 2 with feedback', time: '1h ago', tone: 'success' },
    ],
  },
};

export const intakeViewModels: Record<string, IntakeViewModel> = {
  'acme-payments-modernization': {
    engagementId: 'acme-payments-modernization',
    messages: [
      { id: 'm1', role: 'user', content: 'Need a technical proposal for Acme Financial focused on modernization, governance, and phased rollout.' },
      { id: 'm2', role: 'system', content: 'Detected a proposal workflow. I still need timeline preference, output format, and transcript references.' },
      { id: 'm3', role: 'user', content: 'Use MeetMinds++ transcript MM-1842 and keep output in DOCX.' },
    ],
    extractedFields: [
      { label: 'Collateral type', value: 'Technical proposal' },
      { label: 'Client', value: 'Acme Financial' },
      { label: 'Format', value: 'DOCX' },
      { label: 'Transcript', value: 'MM-1842 linked', tone: 'success' },
      { label: 'Missing fields', value: 'Budget signals, reviewer list', tone: 'warning' },
    ],
    missingFields: ['Budget signals', 'Reviewer list', 'Desired decision deadline'],
    uploadHints: ['RFP.pdf', 'Q&A.xlsx', 'previous-proposal.docx'],
  },
};
