import { useMemo, useState } from 'react';
import { Button, EmptyState, ErrorState, StateTabs } from '../components/ui';

export type DemoState = 'live' | 'loading' | 'empty' | 'error';

export function useDemoState(initial: DemoState = 'live') {
  const [state, setState] = useState<DemoState>(initial);

  const controls = useMemo(
    () => (
      <>
        <StateTabs state={state} onChange={setState} />
        <Button tone="secondary">Open prototype notes</Button>
      </>
    ),
    [state],
  );

  return { state, controls };
}

export function renderStaticState(
  state: DemoState,
  options: {
    loading: JSX.Element;
    emptyTitle: string;
    emptyBody: string;
    errorTitle: string;
    errorBody: string;
  },
) {
  if (state === 'loading') {
    return options.loading;
  }

  if (state === 'empty') {
    return <EmptyState title={options.emptyTitle} body={options.emptyBody} action={<Button>Create new artifact</Button>} />;
  }

  if (state === 'error') {
    return <ErrorState title={options.errorTitle} body={options.errorBody} />;
  }

  return null;
}
