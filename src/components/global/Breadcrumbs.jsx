import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { getFeaturesForRole } from '../../data/roleFeatures';
import { uiString } from '../../utils/i18n';
import './Breadcrumbs.css';

const PATH_KEYS = {
  '/hub': 'home',
  '/homepage': 'featureAskHcps',
  '/tutor': 'featureTutor',
  '/planner': 'featurePlanner',
  '/staff/insights': 'featureInsights',
  '/family/support': 'featureFamily',
  '/schedule': 'featureSchedule',
  '/schedule/analysis': 'featureAnalysis',
  '/leader/query': 'featureLeader',
  '/analytics': 'featureAnalytics',
};

export default function Breadcrumbs() {
  const { currentRole, ROLE_LABELS, clearRole, currentLanguage } = useAppState();
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;

  if (!currentRole || pathname === '/') return null;

  const pathLabel = (path) => {
    const key = PATH_KEYS[path];
    return key ? uiString(key, currentLanguage) : uiString('breadcrumbPage', currentLanguage);
  };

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
    crumbs.push({ label: uiString('home', currentLanguage), to: null });
  } else if (feature) {
    crumbs.push({ label: uiString('home', currentLanguage), to: '/hub' });
    const label = pathLabel(pathname) || (feature.titleKey
      ? uiString(feature.titleKey, currentLanguage)
      : feature.title);
    crumbs.push({ label, to: null });
    if (pathname === '/schedule/analysis') {
      crumbs.pop();
      crumbs.push({ label: pathLabel('/schedule'), to: '/schedule' });
      crumbs.push({ label: pathLabel('/schedule/analysis'), to: null });
    }
  } else {
    crumbs.push({ label: uiString('home', currentLanguage), to: '/hub' });
    crumbs.push({ label: pathLabel(pathname), to: null });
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
