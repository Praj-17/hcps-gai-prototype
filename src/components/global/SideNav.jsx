import { NavLink, useLocation } from 'react-router-dom';
import { Home, PanelLeftClose, PanelLeft } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { getFeaturesForRole } from '../../data/roleFeatures';
import './SideNav.css';

export default function SideNav({ collapsed, onToggle }) {
  const { currentRole, ROLE_LABELS } = useAppState();
  const location = useLocation();
  const features = getFeaturesForRole(currentRole);

  if (!currentRole) return null;

  return (
    <aside
      className={`side-nav ${collapsed ? 'side-nav--collapsed' : ''}`}
      aria-label="Feature navigation"
    >
      <div className="side-nav-top">
        {!collapsed && (
          <div className="side-nav-role">
            <span className="side-nav-role-label">Signed in as</span>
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
          title="Home"
        >
          <Home size={18} aria-hidden="true" />
          {!collapsed && <span>Home</span>}
        </NavLink>

        {features.map((feature) => {
          const Icon = feature.icon;
          const active =
            location.pathname === feature.path ||
            (feature.path !== '/hub' && location.pathname.startsWith(`${feature.path}/`));
          return (
            <NavLink
              key={feature.id}
              to={feature.path}
              className={`side-nav-link ${active ? 'active' : ''}`}
              title={feature.title}
            >
              <Icon size={18} aria-hidden="true" />
              {!collapsed && (
                <span className="side-nav-link-text">
                  <span>{feature.title}</span>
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
