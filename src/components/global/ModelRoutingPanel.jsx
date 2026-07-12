import { useRef } from 'react';
import { Settings, X } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { useFocusTrap } from '../../utils/useFocusTrap';
import './ModelRoutingPanel.css';

export default function ModelRoutingPanel() {
  const {
    modelRoutingOpen,
    setModelRoutingOpen,
    selectedModel,
    setSelectedModel,
    MODEL_OPTIONS,
  } = useAppState();
  const panelRef = useRef(null);

  useFocusTrap(modelRoutingOpen, panelRef, () => setModelRoutingOpen(false));

  if (!modelRoutingOpen) return null;

  return (
    <div className="model-overlay" role="presentation" onClick={() => setModelRoutingOpen(false)}>
      <aside
        ref={panelRef}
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
            type="button"
            className="btn-ghost"
            aria-label="Close model routing"
            onClick={() => setModelRoutingOpen(false)}
          >
            <X size={18} />
          </button>
        </header>
        <p className="model-intro">
          Model-agnostic routing — no vendor lock-in. This panel demonstrates how HCPS can assign a preferred model per use case in production. Interview demo responses remain scripted regardless of selection.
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
