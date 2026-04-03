export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'pending';

export type EngagementStage =
  | 'stage_1_first_meeting'
  | 'stage_2_post_discovery'
  | 'stage_3_proposal'
  | 'stage_4_defense'
  | 'stage_5_sow';

export type EngagementStatus = 'active' | 'blocked' | 'awaiting_review' | 'approved';

export interface SessionUser {
  id: string;
  fullName: string;
  email: string;
  role: 'am' | 'dm' | 'reviewer' | 'sales_head' | 'admin';
}

export interface EngagementSummary {
  id: string;
  engagementCode: string;
  clientName: string;
  opportunityTitle: string;
  currentStage: EngagementStage;
  status: EngagementStatus;
  blockerSummary: string | null;
  lastActivityAt: string;
  ownerName: string;
}

export interface EngagementDetail extends EngagementSummary {
  opportunitySummary: string;
  industry: string;
  nextAction: string;
  metrics: Array<{ label: string; value: string; tone: StatusTone }>;
  artifacts: Array<{ id: string; title: string; updatedAt: string; status: string }>;
  gates: Array<{ id: string; name: string; status: string; tone: StatusTone }>;
  activity: Array<{ id: string; actor: string; text: string; time: string; tone: StatusTone }>;
}

export interface IntakeMessage {
  id: string;
  role: 'user' | 'system';
  content: string;
}

export interface IntakeField {
  label: string;
  value: string;
  tone?: StatusTone;
}

export interface IntakeViewModel {
  engagementId: string;
  messages: IntakeMessage[];
  extractedFields: IntakeField[];
  missingFields: string[];
  uploadHints: string[];
}
