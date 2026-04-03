import { redirect } from 'next/navigation';
import { AppShell } from '@/components/app-shell';
import { getMockSession } from '@/lib/auth/session';

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = getMockSession();

  if (!session) {
    redirect('/login');
  }

  return <AppShell>{children}</AppShell>;
}
