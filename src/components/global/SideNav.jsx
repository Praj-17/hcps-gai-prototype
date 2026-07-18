import { NavLink, useLocation } from 'react-router-dom';
import { Home, PanelLeftClose, PanelLeft } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { getFeaturesForRole } from '../../data/roleFeatures';
import { uiString } from '../../utils/i18n';
import './SideNav.css';

export default function SideNav({ collapsed, onToggle }) {
  const { currentRole, ROLE_LABELS, currentLanguage } = useAppState();
  const location = useLocation();
  const features = getFeaturesForRole(currentRole);

  if (!currentRole) return null;

  const featureTitle = (feature) =>
    feature.titleKey ? uiString(feature.titleKey, currentLanguage) : feature.title;

  return (
    <aside
      className={`side-nav ${collapsed ? 'side-nav--collapsed' : ''}`}
      aria-label="Feature navigation"
    >
      <div className="side-nav-top">
        {!collapsed && (
          <div className="side-nav-role">
            <span className="side-nav-role-label">{uiString('signedInAs', currentLanguage)}</span>
            <strong>{ROLE_LABELS[currentRole]}</strong>
          </div>
        )}
        <button
          type="button"
          className="side-nav-toggle"
          onClick={onToggle}
          aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
          aria-expanded={!collapsed}
        >
          {collapsed ? <PanelLeft size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>

      <nav className="side-nav-links">
        <NavLink
          to="/hub"
          className={({ isActive }) =>
            `side-nav-link ${isActive || location.pathname === '/hub' ? 'active' : ''}`
          }
          title={uiString('home', currentLanguage)}
        >
          <Home size={18} aria-hidden="true" />
          {!collapsed && <span>{uiString('home', currentLanguage)}</span>}
        </NavLink>

        {features.map((feature) => {
          const Icon = feature.icon;
          const title = featureTitle(feature);
          const active =
            location.pathname === feature.path ||
            (feature.path !== '/hub' && location.pathname.startsWith(`${feature.path}/`));
          return (
            <NavLink
              key={feature.id}
              to={feature.path}
              className={`side-nav-link ${active ? 'active' : ''}`}
              title={title}
            >
              <Icon size={18} aria-hidden="true" />
              {!collapsed && (
                <span className="side-nav-link-text">
                  <span>{title}</span>
                  {feature.useCase && (
                    <span className="side-nav-uc">UC{feature.useCase}</span>
                  )}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
