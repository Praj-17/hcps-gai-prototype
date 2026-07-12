import { useEffect, useId, useRef } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { uiString } from '../../utils/i18n';
import { useFocusTrap } from '../../utils/useFocusTrap';
import './EscalationModal.css';

export default function EscalationModal({ transcript = '' }) {
  const { escalationOpen, setEscalationOpen, showToast, currentLanguage } = useAppState();
  const titleId = useId();
  const modalRef = useRef(null);

  useFocusTrap(escalationOpen, modalRef, () => setEscalationOpen(false));

  useEffect(() => {
    if (!escalationOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setEscalationOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [escalationOpen, setEscalationOpen]);

  if (!escalationOpen) return null;

  const body = transcript || 'Conversation transcript attached.';

  return (
    <div className="esc-overlay" role="presentation">
      <div ref={modalRef} className="esc-modal card" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <h2 id={titleId}>{uiString('escalationTitle', currentLanguage)}</h2>
        <p>{uiString('escalationBody', currentLanguage)}</p>
        <div className="esc-composer">
          <label>
            To
            <input type="text" readOnly value="helpdesk@henrico.k12.va.us" />
          </label>
          <label>
            Message
            <textarea readOnly rows={6} value={body} />
          </label>
        </div>
        <div className="esc-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setEscalationOpen(false);
              showToast(uiString('escalationToast', currentLanguage));
            }}
          >
            {uiString('escalationSend', currentLanguage)}
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => setEscalationOpen(false)}>
            {uiString('escalationContinue', currentLanguage)}
          </button>
        </div>
      </div>
    </div>
  );
}
