import { useState, useRef, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import AIDisclosureBanner from '../../components/global/AIDisclosureBanner';
import SocraticBanner from '../../components/global/SocraticBanner';
import UseCaseBadge from '../../components/global/UseCaseBadge';
import ChatBubble from '../../components/global/ChatBubble';
import ChatInput from '../../components/global/ChatInput';
import TypingIndicator from '../../components/global/TypingIndicator';
import { useAppState } from '../../context/AppStateContext';
import { findResponse, getReplyChips, isRtl } from '../../utils/scriptEngine';
import { uiString } from '../../utils/i18n';
import { mockLatency } from '../../utils/mockLatency';
import script from '../../data/scripts/uc2_tutor.json';
import './TutorChat.css';

const SCREEN_ID = 'uc2-tutor';

export default function TutorChat() {
  const {
    currentLanguage,
    chatHistory,
    conversationState,
    appendMessage,
    setScreenHistory,
    setScreenConversationState,
    logAuditEvent,
    ROLE_LABELS,
    currentRole,
  } = useAppState();
  const [typing, setTyping] = useState(false);
  const messages = chatHistory[SCREEN_ID] || [];
  const endRef = useRef(null);

  const lastAi = useMemo(
    () => [...messages].reverse().find((m) => m.role === 'ai'),
    [messages]
  );

  const [extraChips, setExtraChips] = useState(() => getReplyChips(script, null));

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    if (messages.length === 0 && script.welcome) {
      setScreenHistory(SCREEN_ID, [{ ...script.welcome, role: 'ai' }]);
    }
  }, [messages.length, setScreenHistory]);

  useEffect(() => {
    setExtraChips(getReplyChips(script, lastAi));
  }, [currentLanguage, lastAi]);

  const handleSend = async ({ text, translations, chipId }) => {
    appendMessage(SCREEN_ID, {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
      translations: translations || {},
      chipId,
    });
    setTyping(true);
    try {
      await mockLatency();
      const { message, conversationState: newState } = findResponse(
        script,
        text,
        conversationState[SCREEN_ID]
      );
      setScreenConversationState(SCREEN_ID, newState);
      appendMessage(SCREEN_ID, { ...message, id: `${message.id}-${Date.now()}` });
      setExtraChips(getReplyChips(script, message));
      logAuditEvent({
        role: currentRole ? ROLE_LABELS[currentRole] : 'Student',
        eventType: 'Tutor interaction',
        severity: 'low',
        status: 'Logged',
        detail: `Socratic tutor turn: ${chipId || text.slice(0, 40)}`,
      });
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="tutor-page" dir={isRtl(currentLanguage) ? 'rtl' : 'ltr'}>
      <UseCaseBadge number={2} />
      <div className="tutor-header-row">
        <div>
          <h1 className="page-title">GAI Tutor</h1>
          <p className="page-subtitle">Socratic homework help — answers are guided, not given.</p>
        </div>
        <Link to="/hub" className="back-btn">
          ← All features
        </Link>
      </div>
      <div className="tutor-shell card">
        <SocraticBanner />
        <AIDisclosureBanner />
        <div className="chat-messages tutor-messages" aria-live="polite">
          {messages.map((m) => (
            <ChatBubble key={m.id} message={m} />
          ))}
          {typing && <TypingIndicator />}
          <div ref={endRef} />
        </div>
        <div style={{ padding: '0.75rem' }}>
          <ChatInput
            onSend={handleSend}
            suggestedPrompts={extraChips}
            disabled={typing}
            language={currentLanguage}
            placeholder={uiString('tutorPlaceholder', currentLanguage)}
          />
        </div>
      </div>
    </div>
  );
}
