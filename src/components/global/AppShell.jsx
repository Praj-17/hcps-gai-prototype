import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import SkipLink from './SkipLink';
import SideNav from './SideNav';
import Breadcrumbs from './Breadcrumbs';
import ResponsibleAIPanel from './ResponsibleAIPanel';
import ModelRoutingPanel from './ModelRoutingPanel';
import EscalationModal from './EscalationModal';
import { useAppState } from '../../context/AppStateContext';
import './AppShell.css';

export default function AppShell({ children, transcript = '' }) {
  const { toast, currentRole } = useAppState();
  const [navCollapsed, setNavCollapsed] = useState(false);

  return (
    <div className="app-shell">
      <SkipLink />
      <Header />
      <div className={`app-body ${currentRole ? 'app-body--with-nav' : ''}`}>
        {currentRole && (
          <SideNav
            collapsed={navCollapsed}
            onToggle={() => setNavCollapsed((v) => !v)}
          />
        )}
        <div className="app-content-column">
          <main id="main-content" className="app-main" tabIndex={-1}>
            {currentRole && <Breadcrumbs />}
            {children}
          </main>
          <Footer />
        </div>
      </div>
      <ResponsibleAIPanel />
      <ModelRoutingPanel />
      <EscalationModal transcript={transcript} />
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
