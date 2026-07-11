import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import './FeedbackWidget.css';

export default function FeedbackWidget({ messageId }) {
  const { feedbackFlags, setFeedback, currentRole, ROLE_LABELS } = useAppState();
  const value = feedbackFlags[messageId];
  const roleLabel = currentRole ? ROLE_LABELS[currentRole] : 'Unknown';

  return (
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
        onClick={() => setFeedback(messageId, 'down', { role: roleLabel, detail: 'User flagged AI response for review' })}
      >
        <ThumbsDown size={16} />
      </button>
    </div>
  );
}
