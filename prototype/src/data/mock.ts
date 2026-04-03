export type Stage =
  | 'Stage 1'
  | 'Stage 2'
  | 'Stage 3'
  | 'Stage 4'
  | 'Stage 5';

export type StatusTone =
  | 'neutral'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'accent';

export type Engagement = {
  id: string;
  code: string;
  client: string;
  domain: string;
  industry: string;
  owner: string;
  deliveryManager: string;
  stage: Stage;
  status: string;
  statusTone: StatusTone;
  opportunity: string;
  summary: string;
  blockers: string[];
  approvalsPending: number;
  lastActivity: string;
  health: string;
  artifactTitle: string;
  nextMilestone: string;
};

export type ApprovalItem = {
  id: string;
  title: string;
  engagementCode: string;
  client: string;
  gate: string;
  assignee: string;
  due: string;
  status: string;
  tone: StatusTone;
  stage: Stage;
  notes: string;
};

export type ArtifactSection = {
  id: string;
  label: string;
  summary: string;
  status: string;
  owner: string;
  score: string;
  comments: number;
  excerpt: string;
};

export type TimelineItem = {
  id: string;
  title: string;
  actor: string;
  time: string;
  detail: string;
  tone: StatusTone;
};

export type VersionItem = {
  id: string;
  version: string;
  createdBy: string;
  createdAt: string;
  reason: string;
  impact: string;
};

export type DiffItem = {
  id: string;
  label: string;
  before: string;
  after: string;
  impact: string;
};

export type TemplateItem = {
  id: string;
  name: string;
  channel: string;
  version: string;
  owner: string;
  status: string;
  tone: StatusTone;
  lastUpdated: string;
};

export const navRoutes = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Engagements', path: '/engagements' },
  { label: 'Intake', path: '/intake' },
  { label: 'Artifact Review', path: '/artifact-review' },
  { label: 'Versions', path: '/version-history' },
  { label: 'Approvals', path: '/approvals' },
  { label: 'Reviewer', path: '/reviewer' },
  { label: 'Defense', path: '/defense-approval' },
  { label: 'SOW', path: '/sow-walkthrough' },
  { label: 'Admin', path: '/admin/templates' },
] as const;

export const statCards = [
  { label: 'Active engagements', value: '24', delta: '+4 this week', tone: 'accent' as const },
  { label: 'Approvals due today', value: '7', delta: '2 overdue', tone: 'warning' as const },
  { label: 'Blocked artifacts', value: '3', delta: '1 compliance hold', tone: 'danger' as const },
  { label: 'Exports generated', value: '18', delta: '92% on first pass', tone: 'success' as const },
];

export const engagements: Engagement[] = [
  {
    id: 'eng-1',
    code: 'PO-2026-0042',
    client: 'Northstar Bank',
    domain: 'Retail Banking',
    industry: 'BFSI',
    owner: 'Ariana Shah',
    deliveryManager: 'Ravi Menon',
    stage: 'Stage 3',
    status: 'Awaiting gate review',
    statusTone: 'warning',
    opportunity: 'Digital lending transformation proposal',
    summary: 'Proposal storyline is approved; pricing estimates are under review with a variance warning.',
    blockers: ['Pricing gate pending', 'Need revised implementation timeline'],
    approvalsPending: 2,
    lastActivity: '18 min ago',
    health: 'Medium risk',
    artifactTitle: 'Technical proposal v4',
    nextMilestone: 'Gate 3 review at 16:30',
  },
  {
    id: 'eng-2',
    code: 'PO-2026-0037',
    client: 'Aurora Health',
    domain: 'Provider Operations',
    industry: 'Healthcare',
    owner: 'Mina George',
    deliveryManager: 'Sanjay Iyer',
    stage: 'Stage 4',
    status: 'Defense approval requested',
    statusTone: 'accent',
    opportunity: 'Care coordination defense deck',
    summary: 'Defense deck and objection pack are ready for Sales Head review.',
    blockers: [],
    approvalsPending: 1,
    lastActivity: '43 min ago',
    health: 'Healthy',
    artifactTitle: 'Defense deck v2',
    nextMilestone: 'Sales Head decision by EOD',
  },
  {
    id: 'eng-3',
    code: 'PO-2026-0029',
    client: 'VoltEdge Logistics',
    domain: 'Warehouse Automation',
    industry: 'Supply Chain',
    owner: 'Ritika Anand',
    deliveryManager: 'Karthik Rao',
    stage: 'Stage 2',
    status: 'Discovery enrichment running',
    statusTone: 'info',
    opportunity: 'Post-discovery deck for control tower modernization',
    summary: 'Transcript normalization finished; case-study enrichment and solution shaping are in progress.',
    blockers: ['Awaiting one case study approval'],
    approvalsPending: 0,
    lastActivity: '5 min ago',
    health: 'Healthy',
    artifactTitle: 'Post-discovery deck draft',
    nextMilestone: 'Draft review tomorrow 10:00',
  },
  {
    id: 'eng-4',
    code: 'PO-2026-0018',
    client: 'Helio Energy',
    domain: 'Grid Intelligence',
    industry: 'Energy',
    owner: 'Ishita Verma',
    deliveryManager: 'Manoj Pillai',
    stage: 'Stage 5',
    status: 'SOW dual approval',
    statusTone: 'success',
    opportunity: 'Managed analytics SOW',
    summary: 'All sections are locked except commercial assumptions awaiting DM comment.',
    blockers: ['DM comment on liabilities clause'],
    approvalsPending: 1,
    lastActivity: '1 hr ago',
    health: 'Low risk',
    artifactTitle: 'SOW draft v6',
    nextMilestone: 'Dual approval closure tomorrow',
  },
];

export const approvals: ApprovalItem[] = [
  {
    id: 'apr-1',
    title: 'Pricing and estimates gate',
    engagementCode: 'PO-2026-0042',
    client: 'Northstar Bank',
    gate: 'Gate 3',
    assignee: 'Finance reviewer',
    due: 'Today, 16:30',
    status: 'Pending',
    tone: 'warning',
    stage: 'Stage 3',
    notes: 'Variance between provider scoring and estimate assumptions.',
  },
  {
    id: 'apr-2',
    title: 'Defense approval',
    engagementCode: 'PO-2026-0037',
    client: 'Aurora Health',
    gate: 'Defense',
    assignee: 'Sales Head',
    due: 'Today, 18:00',
    status: 'Ready for decision',
    tone: 'accent',
    stage: 'Stage 4',
    notes: 'Deck includes objection handling and implementation model summary.',
  },
  {
    id: 'apr-3',
    title: 'SOW section signoff',
    engagementCode: 'PO-2026-0018',
    client: 'Helio Energy',
    gate: 'SOW dual approval',
    assignee: 'Delivery Manager',
    due: 'Tomorrow, 11:00',
    status: 'Approved with feedback',
    tone: 'success',
    stage: 'Stage 5',
    notes: 'Minor redlines on liabilities wording only.',
  },
];

export const artifactSections: ArtifactSection[] = [
  {
    id: 'sec-1',
    label: 'Executive narrative',
    summary: 'Frames the transformation case, urgency, and measurable business outcomes.',
    status: 'Approved storyline',
    owner: 'Ariana Shah',
    score: '92/100',
    comments: 3,
    excerpt:
      'Northstar needs a lending journey that reduces approval time from days to minutes while preserving underwriting control and compliance confidence.',
  },
  {
    id: 'sec-2',
    label: 'Target architecture',
    summary: 'Defines orchestration, data products, and operating model shifts.',
    status: 'Needs technical revision',
    owner: 'Ravi Menon',
    score: '84/100',
    comments: 5,
    excerpt:
      'The proposed control plane centralizes intake, risk scoring, document generation, and exception routing across origination and servicing.',
  },
  {
    id: 'sec-3',
    label: 'Commercial model',
    summary: 'Packages implementation waves, estimate ranges, and assumptions.',
    status: 'Under compliance review',
    owner: 'Finance reviewer',
    score: '78/100',
    comments: 4,
    excerpt:
      'Commercials assume a three-wave rollout with a 14-week mobilization, shared QA pod, and phased platform hardening.',
  },
];

export const timeline: TimelineItem[] = [
  {
    id: 'tl-1',
    title: 'Compliance scoring completed',
    actor: 'Scoring worker',
    time: '12 min ago',
    detail: 'Provider variance exceeded threshold for pricing assumptions; manual review recommended.',
    tone: 'warning',
  },
  {
    id: 'tl-2',
    title: 'Gate 2 approved with feedback',
    actor: 'Priya Nair',
    time: '1 hr ago',
    detail: 'Requested tighter language around platform observability and handoff ownership.',
    tone: 'success',
  },
  {
    id: 'tl-3',
    title: 'Revision requested',
    actor: 'Ariana Shah',
    time: '3 hr ago',
    detail: 'Target architecture section sent back for section-level rewrite only.',
    tone: 'accent',
  },
];

export const versions: VersionItem[] = [
  {
    id: 'ver-4',
    version: 'v4',
    createdBy: 'Targeted revision worker',
    createdAt: 'Today, 13:08',
    reason: 'Pricing assumptions normalized to latest estimate',
    impact: 'Downstream approvals invalidated: Gate 3 only',
  },
  {
    id: 'ver-3',
    version: 'v3',
    createdBy: 'Ariana Shah',
    createdAt: 'Today, 10:14',
    reason: 'Updated timeline and target architecture',
    impact: 'Storyline gate preserved',
  },
  {
    id: 'ver-2',
    version: 'v2',
    createdBy: 'Proposal generation worker',
    createdAt: 'Yesterday, 18:42',
    reason: 'Full draft refresh after discovery import',
    impact: 'Created baseline for Gate 1',
  },
];

export const diffs: DiffItem[] = [
  {
    id: 'diff-1',
    label: 'Commercial model',
    before: 'Wave 2 assumed shared QA from week 10 and omitted regression coverage for legacy integrations.',
    after: 'Wave 2 now includes dedicated QA from week 8, full regression support, and explicit stabilization budget.',
    impact: 'Estimate increased by 8%; pricing gate review required.',
  },
  {
    id: 'diff-2',
    label: 'Target architecture',
    before: 'Observability stack described as optional enhancement after go-live.',
    after: 'Observability stack is now positioned as Day 1 foundation with command-center alerting and operational dashboards.',
    impact: 'Improves technical review confidence and aligns with internal operations positioning.',
  },
];

export const templates: TemplateItem[] = [
  {
    id: 'tpl-1',
    name: 'Technical Proposal Core',
    channel: 'DOCX / JSON',
    version: 'v12',
    owner: 'Revenue Ops',
    status: 'Active',
    tone: 'success',
    lastUpdated: '2 days ago',
  },
  {
    id: 'tpl-2',
    name: 'Defense Deck Premium',
    channel: 'PPTX / JSON',
    version: 'v5',
    owner: 'Sales Strategy',
    status: 'Pilot',
    tone: 'accent',
    lastUpdated: 'Yesterday',
  },
  {
    id: 'tpl-3',
    name: 'SOW Enterprise',
    channel: 'DOCX / PDF',
    version: 'v8',
    owner: 'Delivery Excellence',
    status: 'Needs review',
    tone: 'warning',
    lastUpdated: '4 days ago',
  },
];

export const intakePrompts = [
  'Create a proposal follow-up for Northstar Bank using the latest RFP and discovery transcript.',
  'Prepare a defense deck with likely objections and a concise delivery model slide.',
  'Start an SOW from the approved proposal and carry over commercial assumptions.',
];

export const reviewerChecklist = [
  'Storyline aligns to client outcomes',
  'Solution architecture is implementation-ready',
  'Risks and assumptions are explicit',
  'Pricing rationale matches estimate inputs',
];
