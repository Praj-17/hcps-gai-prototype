import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { uiString } from '../../utils/i18n';
import './FeedbackWidget.css';

const EMOJI_OPTIONS = [
  { id: 'great', emoji: '😊', labelKey: 'satisfactionGreat' },
  { id: 'okay', emoji: '😐', labelKey: 'satisfactionOkay' },
  { id: 'poor', emoji: '😞', labelKey: 'satisfactionPoor' },
];

export default function FeedbackWidget({ messageId, showSatisfaction = false }) {
  const {
    feedbackFlags,
    satisfactionFlags,
    setFeedback,
    setSatisfaction,
    currentRole,
    ROLE_LABELS,
    currentLanguage,
  } = useAppState();
  const value = feedbackFlags[messageId];
  const satisfaction = satisfactionFlags[messageId];
  const roleLabel = currentRole ? ROLE_LABELS[currentRole] : 'Unknown';

  return (
    <div className="feedback-widget-wrap">
      <div className="feedback-widget" role="group" aria-label="Rate this response">
        <button
          type="button"
          className={`fb-btn ${value === 'up' ? 'active' : ''}`}
          aria-label="Thumbs up"
          aria-pressed={value === 'up'}
          onClick={() => setFeedback(messageId, 'up', { role: roleLabel })}
        >
          <ThumbsUp size={16} />
        </button>
        <button
          type="button"
          className={`fb-btn ${value === 'down' ? 'active down' : ''}`}
          aria-label="Thumbs down"
          aria-pressed={value === 'down'}
          onClick={() =>
            setFeedback(messageId, 'down', {
              role: roleLabel,
              detail: 'User flagged AI response for review',
            })
          }
        >
          <ThumbsDown size={16} />
        </button>
      </div>
      {showSatisfaction && (
        <div className="satisfaction-row" role="group" aria-label={uiString('satisfactionPrompt', currentLanguage)}>
          <span className="satisfaction-label">{uiString('satisfactionPrompt', currentLanguage)}</span>
          {EMOJI_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`emoji-btn ${satisfaction === opt.id ? 'active' : ''}`}
              aria-label={uiString(opt.labelKey, currentLanguage)}
              aria-pressed={satisfaction === opt.id}
              onClick={() => setSatisfaction(messageId, opt.id, { role: roleLabel })}
            >
              {opt.emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
