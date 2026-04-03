import { Navigate, Route, Routes } from 'react-router-dom';
import { Shell } from './components/ui';
import { navRoutes } from './data/mock';
import { AdminTemplatesPage } from './pages/admin-templates';
import { ApprovalsPage } from './pages/approvals';
import { ArtifactReviewPage } from './pages/artifact-review';
import { DashboardPage } from './pages/dashboard';
import { DefenseApprovalPage } from './pages/defense-approval';
import { EngagementDetailPage } from './pages/engagement-detail';
import { EngagementListPage } from './pages/engagement-list';
import { IntakePage } from './pages/intake';
import { NotFoundPage } from './pages/not-found';
import { ReviewerViewPage } from './pages/reviewer';
import { SowWalkthroughPage } from './pages/sow-walkthrough';
import { VersionHistoryPage } from './pages/version-history';

export default function App() {
  return (
    <Shell navItems={navRoutes}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/engagements" element={<EngagementListPage />} />
        <Route path="/engagements/:id" element={<EngagementDetailPage />} />
        <Route path="/intake" element={<IntakePage />} />
        <Route path="/artifact-review" element={<ArtifactReviewPage />} />
        <Route path="/version-history" element={<VersionHistoryPage />} />
        <Route path="/approvals" element={<ApprovalsPage />} />
        <Route path="/reviewer" element={<ReviewerViewPage />} />
        <Route path="/defense-approval" element={<DefenseApprovalPage />} />
        <Route path="/sow-walkthrough" element={<SowWalkthroughPage />} />
        <Route path="/admin/templates" element={<AdminTemplatesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Shell>
  );
}
