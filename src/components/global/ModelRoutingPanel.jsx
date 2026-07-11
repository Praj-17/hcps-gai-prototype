import { useEffect, useRef } from 'react';
import { Settings, X } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import './ModelRoutingPanel.css';

export default function ModelRoutingPanel() {
  const {
    modelRoutingOpen,
    setModelRoutingOpen,
    selectedModel,
    setSelectedModel,
    MODEL_OPTIONS,
  } = useAppState();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!modelRoutingOpen) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setModelRoutingOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modelRoutingOpen, setModelRoutingOpen]);

  if (!modelRoutingOpen) return null;

  return (
    <div className="model-overlay" role="presentation" onClick={() => setModelRoutingOpen(false)}>
      <aside
        className="model-panel card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="model-heading"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="model-header">
          <div className="model-title-row">
            <Settings size={18} aria-hidden="true" />
            <h2 id="model-heading">Model routing</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="btn-ghost"
            aria-label="Close model routing"
            onClick={() => setModelRoutingOpen(false)}
          >
            <X size={18} />
          </button>
        </header>
        <p className="model-intro">
          Model-agnostic routing — no vendor lock-in. HCPS can route requests to the best-fit model per use case.
        </p>
        <ul className="model-list">
          {MODEL_OPTIONS.map((m) => (
            <li key={m.id}>
              <label className="model-option">
                <input
                  type="radio"
                  name="model-route"
                  value={m.id}
                  checked={selectedModel === m.id}
                  onChange={() => setSelectedModel(m.id)}
                />
                <span>
                  <strong>{m.label}</strong>
                  <span className="model-vendor">{m.vendor}</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
