'use client';

import { useQuery } from '@tanstack/react-query';
import { getEngagementDetail, getIntakeViewModel, listEngagements } from '@/lib/api/engagements';

export function useEngagements() {
  return useQuery({ queryKey: ['engagements'], queryFn: listEngagements });
}

export function useEngagementDetail(engagementId: string) {
  return useQuery({ queryKey: ['engagement', engagementId], queryFn: () => getEngagementDetail(engagementId) });
}

export function useIntakeViewModel(engagementId: string) {
  return useQuery({ queryKey: ['intake', engagementId], queryFn: () => getIntakeViewModel(engagementId) });
}
