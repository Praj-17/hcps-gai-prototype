import { useState } from 'react';
import { Copy } from 'lucide-react';
import FeedbackWidget from './FeedbackWidget';
import SourceAttributionPanel from './SourceAttributionPanel';
import { localizeMessageResult, translationFallbackCaption } from '../../utils/i18n';
import { uiString } from '../../utils/i18n';
import { useAppState } from '../../context/AppStateContext';
import './ChatBubble.css';

export default function ChatBubble({ message, showDecorations = true, isLatestAiMessage = false }) {
  const { currentLanguage, showToast } = useAppState();
  const [copied, setCopied] = useState(false);
  const isAi = message.role === 'ai';
  const { text, usedFallback } = localizeMessageResult(message, currentLanguage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      showToast(uiString('copySuccess', currentLanguage));
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(uiString('copyFailed', currentLanguage));
    }
  };

  return (
    <div className={`chat-bubble-row ${isAi ? 'ai' : 'user'}`}>
      <div className={`chat-bubble ${isAi ? 'ai' : 'user'}`}>
        {isAi && message.solTag && (
          <span className="sol-chip" title="Virginia SOL alignment">
            {message.solTag}
          </span>
        )}
        <p>{text}</p>
        {usedFallback && isAi && (
          <p className="translation-fallback-caption">{translationFallbackCaption(currentLanguage)}</p>
        )}
        {isAi && message.isGuardrail && message.contactCard && (
          <div className="contact-card">
            <strong>{uiString('contactSchool', currentLanguage)}</strong>
            <span>{message.contactCard.phone}</span>
            <span>{message.contactCard.email}</span>
          </div>
        )}
        {isAi && showDecorations && (
          <div className="chat-bubble-actions">
            <button
              type="button"
              className="copy-response-btn"
              aria-label={uiString('copyResponse', currentLanguage)}
              onClick={handleCopy}
            >
              <Copy size={14} aria-hidden="true" />
              <span className="copy-response-label">
                {copied ? uiString('copied', currentLanguage) : uiString('copyResponse', currentLanguage)}
              </span>
            </button>
            <SourceAttributionPanel message={message} />
            <FeedbackWidget messageId={message.id} showSatisfaction={isLatestAiMessage} />
          </div>
        )}
      </div>
    </div>
  );
}
