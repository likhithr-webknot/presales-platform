import { NextResponse } from 'next/server';
import { intakeViewModels } from '@/lib/mock-data';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const viewModel = intakeViewModels[params.id] ?? null;

  if (!viewModel) {
    return NextResponse.json({ error: { code: 'NOT_FOUND', message: 'Intake workspace not found' } }, { status: 404 });
  }

  return NextResponse.json(viewModel);
}

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();

  return NextResponse.json({
    ok: true,
    engagementId: params.id,
    echoedPrompt: body?.prompt ?? '',
  });
}
