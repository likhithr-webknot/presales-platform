import { engagementDetails, engagementSummaries, intakeViewModels } from '@/lib/mock-data';

const wait = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

export async function listEngagements() {
  await wait();
  return engagementSummaries;
}

export async function getEngagementDetail(engagementId: string) {
  await wait();
  return engagementDetails[engagementId] ?? engagementDetails['acme-payments-modernization'];
}

export async function getIntakeViewModel(engagementId: string) {
  await wait();
  return intakeViewModels[engagementId] ?? intakeViewModels['acme-payments-modernization'];
}

export async function submitIntakeMessage(_engagementId: string, message: { prompt: string }) {
  await wait();
  return {
    ok: true,
    echoedPrompt: message.prompt,
  };
}
