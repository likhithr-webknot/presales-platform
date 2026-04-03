'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { submitIntakeMessage } from '@/lib/api/engagements';
import { useIntakeUiStore } from '@/stores/intake-ui-store';

const schema = z.object({
  prompt: z.string().min(12, 'Add a little more context for the intake agent.'),
});

type FormValues = z.infer<typeof schema>;

export function IntakeForm({ engagementId }: { engagementId: string }) {
  const queryClient = useQueryClient();
  const draftMessage = useIntakeUiStore((state) => state.draftMessage);
  const setDraftMessage = useIntakeUiStore((state) => state.setDraftMessage);
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { prompt: draftMessage },
  });

  const mutation = useMutation({
    mutationFn: (values: FormValues) => submitIntakeMessage(engagementId, values),
    onSuccess: (_, values) => {
      setDraftMessage('');
      form.reset({ prompt: '' });
      queryClient.invalidateQueries({ queryKey: ['intake', engagementId] });
      queryClient.setQueryData(['intake-last-message', engagementId], values.prompt);
    },
  });

  return (
    <form
      className="space-y-3"
      onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
    >
      <textarea
        {...form.register('prompt')}
        onChange={(event) => {
          form.setValue('prompt', event.target.value);
          setDraftMessage(event.target.value);
        }}
        placeholder="Describe what collateral you need, or add missing context for this engagement..."
        className="min-h-32 w-full rounded-2xl border border-white/10 bg-surface-2 p-4 text-sm text-text-primary outline-none focus:border-accent/40"
      />
      {form.formState.errors.prompt ? <p className="text-sm text-danger">{form.formState.errors.prompt.message}</p> : null}
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={mutation.isPending} className="rounded-full border border-accent/30 bg-accent px-4 py-2 text-sm font-semibold text-slate-900 disabled:opacity-60">{mutation.isPending ? 'Saving...' : 'Send update'}</button>
        <button type="button" className="rounded-full border border-white/10 bg-surface-2 px-4 py-2 text-sm text-text-secondary">Attach files</button>
      </div>
    </form>
  );
}
