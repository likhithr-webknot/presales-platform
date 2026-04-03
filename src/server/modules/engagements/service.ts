import { engagementDetails, engagementSummaries, intakeViewModels } from '@/src/lib/mock-data';

export async function listEngagementSummaries() {
  return engagementSummaries;
}

export async function fetchEngagementDetail(engagementId: string) {
  return engagementDetails[engagementId] ?? null;
}

export async function fetchIntakeWorkspace(engagementId: string) {
  return intakeViewModels[engagementId] ?? null;
}
