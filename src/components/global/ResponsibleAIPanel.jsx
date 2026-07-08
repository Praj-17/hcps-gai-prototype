import { useEffect, useRef } from 'react';
import { Shield, X } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import './ResponsibleAIPanel.css';

const PRINCIPLES = [
  {
    title: 'Purposeful & responsible',
    feature: 'Socratic tutor (UC2) guides learning without giving answers; scripted guardrails everywhere.',
  },
  {
    title: 'Privacy & security',
    feature: 'UC1 PII guardrail declines attendance/grade lookups; no real student data in this demo.',
  },
  {
    title: 'Human oversight',
    feature: 'Thumbs-down escalation connects families to HCPS staff — human-in-the-loop path.',
  },
  {
    title: 'Equity & inclusion',
    feature: 'Six languages with RTL support for Arabic and Dari.',
  },
  {
    title: 'Transparency & explainability',
    feature: 'Source attribution panel shows excerpt, model version, and last-verified date.',
  },
];

export default function ResponsibleAIPanel() {
  const { responsibleAIPanelOpen, setResponsibleAIPanelOpen } = useAppState();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!responsibleAIPanelOpen) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setResponsibleAIPanelOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [responsibleAIPanelOpen, setResponsibleAIPanelOpen]);

  if (!responsibleAIPanelOpen) return null;

  return (
    <div className="rai-overlay" role="presentation" onClick={() => setResponsibleAIPanelOpen(false)}>
      <aside
        className="rai-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rai-heading"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="rai-header">
          <div className="rai-title-row">
            <Shield size={20} aria-hidden="true" />
            <h2 id="rai-heading">Responsible AI</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="btn-ghost"
            aria-label="Close Responsible AI panel"
            onClick={() => setResponsibleAIPanelOpen(false)}
          >
            <X size={20} />
          </button>
        </header>
        <p className="rai-intro">
          Mapped to HCPS AI guiding principles (Attachment K). Each principle is demonstrated by a feature in this prototype.
        </p>
        <ul className="rai-list">
          {PRINCIPLES.map((p) => (
            <li key={p.title}>
              <strong>{p.title}</strong>
              <span>{p.feature}</span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
