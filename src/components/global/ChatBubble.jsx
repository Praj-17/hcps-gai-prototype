import FeedbackWidget from './FeedbackWidget';
import SourceAttributionPanel from './SourceAttributionPanel';
import { localizeMessage, uiString } from '../../utils/i18n';
import { useAppState } from '../../context/AppStateContext';
import './ChatBubble.css';

export default function ChatBubble({ message, showDecorations = true }) {
  const { currentLanguage } = useAppState();
  const isAi = message.role === 'ai';
  const text = localizeMessage(message, currentLanguage);

  return (
    <div className={`chat-bubble-row ${isAi ? 'ai' : 'user'}`}>
      <div className={`chat-bubble ${isAi ? 'ai' : 'user'}`}>
        <p>{text}</p>
        {isAi && message.isGuardrail && message.contactCard && (
          <div className="contact-card">
            <strong>{uiString('contactSchool', currentLanguage)}</strong>
            <span>{message.contactCard.phone}</span>
            <span>{message.contactCard.email}</span>
          </div>
        )}
        {isAi && showDecorations && (
          <>
            <SourceAttributionPanel message={message} />
            <FeedbackWidget messageId={message.id} />
          </>
        )}
      </div>
    </div>
  );
}
