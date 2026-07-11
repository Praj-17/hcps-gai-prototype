import { useEffect, useRef } from 'react';
import { Shield, X } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import './ResponsibleAIPanel.css';

const PRINCIPLES = [
  {
    title: 'Purposeful & responsible',
    feature: 'Socratic tutor (UC2) guides learning without giving answers; guardrails on every conversational surface.',
  },
  {
    title: 'Privacy & security',
    feature: 'UC1 PII guardrail declines attendance/grade lookups; SOC 2 Type II and ISO 27001 certification in process.',
  },
  {
    title: 'Human oversight',
    feature: 'Thumbs-down escalation connects families to HCPS staff; review queue for flagged items.',
  },
  {
    title: 'Equity & inclusion',
    feature: 'Six languages with verified RTL rendering for Arabic and Dari.',
  },
  {
    title: 'Transparency & explainability',
    feature: 'Source attribution shows excerpt, prompt/context, provenance, and model version on every AI response.',
  },
];

const A11Y_CHECKLIST = [
  'Skip link to main content',
  'Keyboard focus rings (:focus-visible)',
  'Screen-reader live regions on chat surfaces',
  'Dialog modals with Escape to close',
  'RTL layout support for Arabic and Dari',
  'Reduced-motion preference respected',
  'WCAG 2.1 AA / Section 508 / VA IT Access Act alignment in progress',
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
          Mapped to HCPS AI guiding principles (Attachment K). Each principle is demonstrated by a feature in this solution.
        </p>
        <ul className="rai-list">
          {PRINCIPLES.map((p) => (
            <li key={p.title}>
              <strong>{p.title}</strong>
              <span>{p.feature}</span>
            </li>
          ))}
        </ul>
        <h3 className="rai-subheading">Accessibility</h3>
        <ul className="rai-checklist">
          {A11Y_CHECKLIST.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="rai-compliance">
          Security compliance: SOC 2 Type II and ISO 27001 — in process (not yet fully attained).
        </p>
      </aside>
    </div>
  );
}
