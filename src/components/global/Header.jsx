import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Shield, Settings } from 'lucide-react';
import PlaceholderSeal from './PlaceholderSeal';
import LanguageSelector from './LanguageSelector';
import { useAppState } from '../../context/AppStateContext';
import './Header.css';

const AI_PATHS = ['/homepage', '/tutor', '/planner', '/family/support', '/leader/query', '/staff/insights'];

export default function Header() {
  const { currentRole, ROLE_LABELS, setResponsibleAIPanelOpen, setModelRoutingOpen, clearRole } =
    useAppState();
  const location = useLocation();
  const navigate = useNavigate();
  const showLang = AI_PATHS.some((p) => location.pathname.startsWith(p));
  const showAnalytics = currentRole === 'buildingAdmin' || currentRole === 'divisionLeader';
  const homePath = '/hub';

  const goSwitchRole = () => {
    clearRole();
    navigate('/');
  };

  return (
    <header className="app-header">
      <div className="header-inner">
        <Link to={homePath} className="header-brand">
          <PlaceholderSeal size={36} />
          <div>
            <strong>Henrico County Public Schools</strong>
            <span>Generative AI Solution</span>
          </div>
        </Link>
        <nav className="header-nav" aria-label="Primary">
          <Link to="/" onClick={() => clearRole()}>
            Switch Role
          </Link>
        </nav>
        <div className="header-utils">
          {showLang && <LanguageSelector />}
          {(showLang || showAnalytics) && (
            <>
              <button
                type="button"
                className="header-rai-btn"
                aria-label="Model routing"
                onClick={() => setModelRoutingOpen(true)}
              >
                <Settings size={16} aria-hidden="true" />
                <span className="header-btn-label">Models</span>
              </button>
              <button
                type="button"
                className="header-rai-btn"
                aria-label="Responsible AI"
                onClick={() => setResponsibleAIPanelOpen(true)}
              >
                <Shield size={16} aria-hidden="true" />
                <span className="header-btn-label">Responsible AI</span>
              </button>
            </>
          )}
          {currentRole && (
            <button
              type="button"
              className="role-badge"
              onClick={goSwitchRole}
              aria-label={`Switch role — currently ${ROLE_LABELS[currentRole]}`}
            >
              {ROLE_LABELS[currentRole]}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
