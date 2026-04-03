import { mockSession } from '@/lib/mock-data';
import type { SessionUser } from '@/types/domain';

export function getMockSession(): SessionUser | null {
  return mockSession;
}
