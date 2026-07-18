import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Shield, Settings } from 'lucide-react';
import PlaceholderSeal from './PlaceholderSeal';
import LanguageSelector from './LanguageSelector';
import { useAppState } from '../../context/AppStateContext';
import { uiString } from '../../utils/i18n';
import './Header.css';

/** Surfaces with Models / Responsible AI panels. */
const AI_PATHS = ['/homepage', '/tutor', '/planner', '/family/support', '/leader/query', '/staff/insights'];

/** Surfaces where content actually localizes — language selector only here. */
const LANG_PATHS = ['/homepage', '/tutor', '/family/support', '/leader/query'];

export default function Header() {
  const {
    currentRole,
    ROLE_LABELS,
    currentLanguage,
    setResponsibleAIPanelOpen,
    setModelRoutingOpen,
    clearRole,
  } = useAppState();
  const location = useLocation();
  const navigate = useNavigate();
  const showLang = LANG_PATHS.some((p) => location.pathname.startsWith(p));
  const showAiPanels = AI_PATHS.some((p) => location.pathname.startsWith(p));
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
            <span>{uiString('brandSubtitle', currentLanguage)}</span>
          </div>
        </Link>
        <nav className="header-nav" aria-label="Primary">
          <Link to="/" onClick={() => clearRole()}>
            {uiString('switchRole', currentLanguage)}
          </Link>
        </nav>
        <div className="header-utils">
          {showLang && <LanguageSelector />}
          {(showAiPanels || showAnalytics) && (
            <>
              <button
                type="button"
                className="header-rai-btn"
                aria-label={uiString('models', currentLanguage)}
                onClick={() => setModelRoutingOpen(true)}
              >
                <Settings size={16} aria-hidden="true" />
                <span className="header-btn-label">{uiString('models', currentLanguage)}</span>
              </button>
              <button
                type="button"
                className="header-rai-btn"
                aria-label={uiString('responsibleAI', currentLanguage)}
                onClick={() => setResponsibleAIPanelOpen(true)}
              >
                <Shield size={16} aria-hidden="true" />
                <span className="header-btn-label">{uiString('responsibleAI', currentLanguage)}</span>
              </button>
            </>
          )}
          {currentRole && (
            <button
              type="button"
              className="role-badge"
              onClick={goSwitchRole}
              aria-label={`${uiString('switchRole', currentLanguage)} — ${ROLE_LABELS[currentRole]}`}
            >
              {ROLE_LABELS[currentRole]}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
