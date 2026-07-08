import { Navigate, Outlet, useLocation } from 'react-router-dom';
import AppShell from './components/global/AppShell';
import { useAppState } from './context/AppStateContext';
import LandingSelect from './pages/LandingSelect';
import FeatureHub from './pages/FeatureHub';
import HCPSMockHomepage from './pages/uc1/HCPSMockHomepage';
import TutorChat from './pages/uc2/TutorChat';
import PlannerWizard from './pages/uc2/PlannerWizard';
import StaffInsightSearch from './pages/uc3/StaffInsightSearch';
import FamilyIntakeWizard from './pages/uc3/FamilyIntakeWizard';
import MasterScheduleBuilder from './pages/uc4/MasterScheduleBuilder';
import DataAnalysisDashboard from './pages/uc4/DataAnalysisDashboard';
import InteractiveQueryChat from './pages/uc5/InteractiveQueryChat';
import AdminAnalyticsDashboard from './pages/admin/AdminAnalyticsDashboard';

function RequireRole({ roles, children }) {
  const { currentRole } = useAppState();
  if (!currentRole) return <Navigate to="/" replace />;
  if (roles && !roles.includes(currentRole)) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function ShellLayout() {
  const { chatHistory } = useAppState();
  const location = useLocation();
  const screenMap = {
    '/homepage': 'uc1',
    '/tutor': 'uc2-tutor',
    '/leader/query': 'uc5',
  };
  const screenId = screenMap[location.pathname];
  const messages = screenId ? chatHistory[screenId] || [] : [];
  const transcript = messages.map((m) => `${m.role.toUpperCase()}: ${m.text}`).join('\n\n');

  return (
    <AppShell transcript={transcript}>
      <Outlet />
    </AppShell>
  );
}

export const appRoutes = [
  { path: '/', element: <LandingSelect /> },
  {
    element: <ShellLayout />,
    children: [
      {
        path: '/hub',
        element: (
          <RequireRole>
            <FeatureHub />
          </RequireRole>
        ),
      },
      {
        path: '/homepage',
        element: (
          <RequireRole roles={['community', 'parent', 'student']}>
            <HCPSMockHomepage />
          </RequireRole>
        ),
      },
      {
        path: '/tutor',
        element: (
          <RequireRole roles={['student']}>
            <TutorChat />
          </RequireRole>
        ),
      },
      {
        path: '/planner',
        element: (
          <RequireRole roles={['student']}>
            <PlannerWizard />
          </RequireRole>
        ),
      },
      {
        path: '/staff/insights',
        element: (
          <RequireRole roles={['teacher']}>
            <StaffInsightSearch />
          </RequireRole>
        ),
      },
      {
        path: '/family/support',
        element: (
          <RequireRole roles={['parent']}>
            <FamilyIntakeWizard />
          </RequireRole>
        ),
      },
      {
        path: '/schedule',
        element: (
          <RequireRole roles={['buildingAdmin']}>
            <MasterScheduleBuilder />
          </RequireRole>
        ),
      },
      {
        path: '/schedule/analysis',
        element: (
          <RequireRole roles={['buildingAdmin']}>
            <DataAnalysisDashboard />
          </RequireRole>
        ),
      },
      {
        path: '/leader/query',
        element: (
          <RequireRole roles={['divisionLeader']}>
            <InteractiveQueryChat />
          </RequireRole>
        ),
      },
      {
        path: '/analytics',
        element: (
          <RequireRole roles={['buildingAdmin', 'divisionLeader']}>
            <AdminAnalyticsDashboard />
          </RequireRole>
        ),
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
];
