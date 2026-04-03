import { useNavigate } from 'react-router-dom';
import { Button, EmptyState, Page } from '../components/ui';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Page title="Route Not Found" subtitle="The requested prototype screen is not part of Sprint 1 route coverage.">
      <EmptyState
        title="Unknown route"
        body="Use the left navigation or mobile route pills to return to a supported prototype page."
        action={<Button onClick={() => navigate('/dashboard')}>Go to dashboard</Button>}
      />
    </Page>
  );
}
