import { NextResponse } from 'next/server';
import { engagementDetails } from '@/lib/mock-data';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const detail = engagementDetails[params.id] ?? null;

  if (!detail) {
    return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'Engagement not found' } }, { status: 404 });
  }

  return NextResponse.json(detail);
}
