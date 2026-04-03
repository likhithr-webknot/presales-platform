import type { SessionUser } from '@/types/domain';

export function canAccessRoute(_user: SessionUser, _route: string) {
  return true;
}
