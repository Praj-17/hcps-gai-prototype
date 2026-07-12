import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { getFeaturesForRole } from '../../data/roleFeatures';
import './Breadcrumbs.css';

const PATH_LABELS = {
  '/hub': 'Home',
  '/homepage': 'Ask HCPS',
  '/tutor': 'GAI Tutor',
  '/planner': 'Academic & Career Planner',
  '/staff/insights': 'Student Insights',
  '/family/support': 'Family Support',
  '/schedule': 'Master Schedule Builder',
  '/schedule/analysis': 'Data Analysis',
  '/leader/query': 'Division Decision Support',
  '/analytics': 'Analytics & Audit',
};

export default function Breadcrumbs() {
  const { currentRole, ROLE_LABELS, clearRole } = useAppState();
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;

  if (!currentRole || pathname === '/') return null;

  const goSwitchRole = () => {
    clearRole();
    navigate('/');
  };

  const features = getFeaturesForRole(currentRole);
  const feature = features.find(
    (f) => pathname === f.path || pathname.startsWith(`${f.path}/`)
  );

  const crumbs = [
    { label: ROLE_LABELS[currentRole], switchRole: true },
  ];

  if (pathname === '/hub') {
    crumbs.push({ label: 'Home', to: null });
  } else if (feature) {
    crumbs.push({ label: 'Home', to: '/hub' });
    const label = PATH_LABELS[pathname] || feature.title;
    crumbs.push({ label, to: null });
    if (pathname === '/schedule/analysis') {
      // Replace last with nested trail: Schedule → Analysis
      crumbs.pop();
      crumbs.push({ label: 'Master Schedule Builder', to: '/schedule' });
      crumbs.push({ label: 'Data Analysis', to: null });
    }
  } else {
    crumbs.push({ label: 'Home', to: '/hub' });
    crumbs.push({ label: PATH_LABELS[pathname] || 'Page', to: null });
  }

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol className="breadcrumbs-list">
        {crumbs.map((crumb, idx) => (
          <li key={`${crumb.label}-${idx}`} className="breadcrumbs-item">
            {idx > 0 && (
              <ChevronRight size={14} className="breadcrumbs-sep" aria-hidden="true" />
            )}
            {crumb.switchRole ? (
              <button type="button" className="breadcrumbs-role-btn" onClick={goSwitchRole}>
                {crumb.label}
              </button>
            ) : crumb.to ? (
              <Link to={crumb.to}>{crumb.label}</Link>
            ) : (
              <span aria-current="page">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
