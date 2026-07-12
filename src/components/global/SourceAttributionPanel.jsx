import { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import './SourceAttributionPanel.css';

export default function SourceAttributionPanel({ message }) {
  const [open, setOpen] = useState(false);
  const { selectedModel, MODEL_OPTIONS } = useAppState();

  if (!message || message.role !== 'ai') return null;

  const tag = message.sourceTag === 'public' ? 'Public Web' : 'Internal HCPS Source';
  const tagClass = message.sourceTag === 'public' ? 'src-public' : 'src-internal';
  const routeLabel = MODEL_OPTIONS.find((m) => m.id === selectedModel)?.label || selectedModel;

  return (
    <div className="source-panel">
      <button
        type="button"
        className="source-toggle"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        How was this generated?
      </button>
      {open && (
        <div className="source-body">
          <span className={`src-chip ${tagClass}`}>{tag}</span>
          <pre className="src-excerpt">{message.sourceExcerpt || 'No excerpt available.'}</pre>
          {message.promptContext && (
            <p className="src-meta">
              <strong>Prompt / context used:</strong> {message.promptContext}
            </p>
          )}
          {message.provenance && (
            <p className="src-meta">
              <strong>Provenance:</strong> {message.provenance}
            </p>
          )}
          <p className="src-meta">
            Model version: {message.modelVersion || 'HCPS GAI Assistant v1.0'}
          </p>
          <p className="src-meta">
            Routing preference (demonstrative): {routeLabel} — scripted demo responses; production routes per use case.
          </p>
          <p className="src-meta">Content last verified: {message.lastUpdated || 'June 2026'}</p>
        </div>
      )}
    </div>
  );
}
