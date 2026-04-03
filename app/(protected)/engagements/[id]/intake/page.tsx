'use client';

import { useState } from 'react';
import { Card, InfoRow } from '@/components/ui';
import { useIntakeViewModel } from '@/hooks/use-engagements';
import { useIntakeUiStore } from '@/stores/intake-ui-store';

export default function IntakePage({ params }: { params: { id: string } }) {
  const { data } = useIntakeViewModel(params.id);
  const { draftMessage, setDraftMessage } = useIntakeUiStore();
  const [submitted, setSubmitted] = useState<string | null>(null);

  if (!data) {
    return <Card title="Intake" subtitle="Loading intake workspace">Loading…</Card>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr,0.8fr]">
      <Card title="Conversational intake" subtitle="Sprint 2 page scaffold with client-side state and query foundation">
        <div className="space-y-3">
          {data.messages.map((message) => (
            <div key={message.id} className={`rounded-2xl border p-4 text-sm ${message.role === 'system' ? 'border-[#24D6FF]/20 bg-[#24D6FF]/10 text-[#EAF4FF]' : 'border-white/10 bg-white/5 text-[#AFC4DA]'}`}>
              {message.content}
            </div>
          ))}
          <textarea
            value={draftMessage}
            onChange={(event) => setDraftMessage(event.target.value)}
            placeholder="Add next prompt or missing context..."
            className="min-h-32 w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-[#EAF4FF] outline-none focus:border-[#24D6FF]/40"
          />
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setSubmitted(draftMessage || 'No message entered')}
              className="rounded-full bg-[#24D6FF] px-4 py-2 text-sm font-semibold text-slate-900"
            >
              Save draft interaction
            </button>
            <button type="button" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#AFC4DA]">
              Upload documents
            </button>
          </div>
          {submitted ? <div className="rounded-2xl border border-[#20D39B]/30 bg-[#20D39B]/10 p-3 text-sm text-[#20D39B]">Saved local draft: {submitted}</div> : null}
        </div>
      </Card>

      <Card title="Extracted fields" subtitle="Ready for backend wiring">
        <div className="space-y-3">
          {data.extractedFields.map((field) => (
            <InfoRow key={field.label} label={field.label} value={field.value} />
          ))}
          <div className="rounded-2xl border border-dashed border-white/10 p-4 text-sm text-[#AFC4DA]">
            Missing fields: {data.missingFields.join(', ')}
          </div>
        </div>
      </Card>
    </div>
  );
}
