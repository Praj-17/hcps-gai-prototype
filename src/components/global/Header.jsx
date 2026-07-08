import { Link, useLocation } from 'react-router-dom';
import { Shield } from 'lucide-react';
import PlaceholderSeal from './PlaceholderSeal';
import LanguageSelector from './LanguageSelector';
import { useAppState } from '../../context/AppStateContext';
import './Header.css';

const AI_PATHS = ['/homepage', '/tutor', '/planner', '/family/support', '/leader/query', '/staff/insights'];

export default function Header() {
  const { currentRole, ROLE_LABELS, ROLE_HOME, setResponsibleAIPanelOpen } = useAppState();
  const location = useLocation();
  const showLang = AI_PATHS.some((p) => location.pathname.startsWith(p));
  const showAnalytics = currentRole === 'buildingAdmin' || currentRole === 'divisionLeader';
  const homePath = ROLE_HOME[currentRole] || '/';

  return (
    <header className="app-header">
      <div className="header-inner">
        <Link to={homePath} className="header-brand">
          <PlaceholderSeal size={36} />
          <div>
            <strong>Henrico County Public Schools</strong>
            <span>GAI Prototype</span>
          </div>
        </Link>
        <nav className="header-nav" aria-label="Primary">
          <Link to={homePath}>Home</Link>
          {showAnalytics && <Link to="/analytics">Analytics</Link>}
          <Link to="/">Switch Role</Link>
        </nav>
        <div className="header-utils">
          {showLang && <LanguageSelector />}
          {(showLang || showAnalytics) && (
            <button
              type="button"
              className="header-rai-btn"
              aria-label="Responsible AI"
              onClick={() => setResponsibleAIPanelOpen(true)}
            >
              <Shield size={16} aria-hidden="true" />
              <span>Responsible AI</span>
            </button>
          )}
          {currentRole && (
            <span className="role-badge">{ROLE_LABELS[currentRole]}</span>
          )}
        </div>
      </div>
    </header>
  );
}
