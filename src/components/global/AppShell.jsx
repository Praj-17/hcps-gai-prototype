import Header from './Header';
import Footer from './Footer';
import SkipLink from './SkipLink';
import ResponsibleAIPanel from './ResponsibleAIPanel';
import ModelRoutingPanel from './ModelRoutingPanel';
import EscalationModal from './EscalationModal';
import { useAppState } from '../../context/AppStateContext';
import './AppShell.css';

export default function AppShell({ children, transcript = '' }) {
  const { toast } = useAppState();

  return (
    <div className="app-shell">
      <SkipLink />
      <Header />
      <main id="main-content" className="app-main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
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
