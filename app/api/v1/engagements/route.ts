import { NextResponse } from 'next/server';
import { engagementSummaries } from '@/lib/mock-data';

export async function GET() {
  return NextResponse.json({ items: engagementSummaries });
}
