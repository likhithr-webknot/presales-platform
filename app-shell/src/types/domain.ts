export type JsonObject = Record<string, unknown>;

export type EngagementStage =
  | 'stage_1_first_meeting'
  | 'stage_2_post_discovery'
  | 'stage_3_proposal'
  | 'stage_4_defense'
  | 'stage_5_sow';

export type EngagementStatus = 'active' | 'blocked' | 'awaiting_review' | 'approved' | 'archived';

export type CollateralType =
  | 'first_meeting_deck'
  | 'post_discovery_deck'
  | 'technical_proposal'
  | 'proposal_defense_deck'
  | 'sow'
  | 'commercial_estimation'
  | 'case_study_document'
  | 'marketing_collateral';

export type ExportFormat = 'pptx' | 'docx' | 'xlsx' | 'pdf' | 'json';
