'use client';

import { useIntakeViewModel } from '@/hooks/use-engagements';
import { LoadingState } from '@/components/ui/loading-state';
import { SectionCard } from '@/components/ui/section-card';
import { InfoRow } from '@/components/ui/info-row';
import { IntakeForm } from '@/components/intake/intake-form';

export function IntakePage({ engagementId }: { engagementId: string }) {
  const { data, isLoading } = useIntakeViewModel(engagementId);

  if (isLoading || !data) {
    return <LoadingState label="Loading intake workspace..." />;
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <SectionCard title="Conversational intake" subtitle="Describe the output you need without filling a huge form">
        <div className="space-y-4">
          {data.messages.map((message) => (
            <div key={message.id} className={`rounded-2xl border p-4 text-sm ${message.role === 'system' ? 'border-accent/20 bg-accent/10 text-text-primary' : 'border-white/8 bg-surface-2 text-text-secondary'}`}>
              <div className="mb-2 text-xs uppercase tracking-[0.18em] text-text-muted">{message.role === 'system' ? 'System' : 'AM'}</div>
              <div>{message.content}</div>
            </div>
          ))}
          <div className="rounded-2xl border border-white/10 bg-surface-2 p-3 text-sm text-text-secondary">Suggested prompts: <span className="text-accent">Add client constraints</span> · <span className="text-accent">Mention competitors</span> · <span className="text-accent">Attach RFP</span></div>
          <IntakeForm engagementId={engagementId} />
        </div>
      </SectionCard>

      <SectionCard title="Extracted fields" subtitle="Structured context built from the conversation">
        <div className="space-y-3">
          {data.extractedFields.map((field) => (
            <InfoRow key={field.label} label={field.label} value={field.value} tone={field.tone} />
          ))}
          <div className="rounded-2xl border border-dashed border-white/10 p-4 text-sm text-text-secondary">Drop files here: {data.uploadHints.join(' · ')}</div>
          <div className="rounded-2xl border border-warning/20 bg-warning/10 p-4 text-sm text-text-secondary">
            Missing info checklist: {data.missingFields.join(', ')}
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
