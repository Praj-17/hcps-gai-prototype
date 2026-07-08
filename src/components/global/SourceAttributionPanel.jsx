import { useState } from 'react';
import './SourceAttributionPanel.css';

export default function SourceAttributionPanel({ message }) {
  const [open, setOpen] = useState(false);
  if (!message || message.role !== 'ai') return null;

  const tag = message.sourceTag === 'public' ? 'Public Web' : 'Internal HCPS Source';
  const tagClass = message.sourceTag === 'public' ? 'src-public' : 'src-internal';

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
          <p className="src-meta">Model version: GAI-Prototype v1.0 (mock)</p>
          <p className="src-meta">Content last verified: {message.lastUpdated || 'June 2026'}</p>
        </div>
      )}
    </div>
  );
}
