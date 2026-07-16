import { useState, useRef, useEffect, useMemo } from 'react';
import { MessageCircle, X } from 'lucide-react';
import PlaceholderSeal from '../../components/global/PlaceholderSeal';
import UseCaseBadge from '../../components/global/UseCaseBadge';
import AIDisclosureBanner from '../../components/global/AIDisclosureBanner';
import ChatBubble from '../../components/global/ChatBubble';
import ChatInput from '../../components/global/ChatInput';
import TypingIndicator from '../../components/global/TypingIndicator';
import { useAppState } from '../../context/AppStateContext';
import { findResponse, getReplyChips, isRtl } from '../../utils/scriptEngine';
import { uiString } from '../../utils/i18n';
import { mockLatency } from '../../utils/mockLatency';
import { useFocusTrap } from '../../utils/useFocusTrap';
import script from '../../data/scripts/uc1_chatbot.json';
import './HCPSMockHomepage.css';

const SCREEN_ID = 'uc1';

export default function HCPSMockHomepage() {
  const {
    currentLanguage,
    chatHistory,
    appendMessage,
    setScreenHistory,
    logAuditEvent,
    ROLE_LABELS,
    currentRole,
  } = useAppState();
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const messages = chatHistory[SCREEN_ID] || [];
  const endRef = useRef(null);
  const chatWidgetRef = useRef(null);
  const launcherRef = useRef(null);

  useFocusTrap(open, chatWidgetRef, () => setOpen(false));

  useEffect(() => {
    if (open) {
      chatWidgetRef.current?.querySelector('.chat-close-btn')?.focus();
    } else {
      launcherRef.current?.focus();
    }
  }, [open]);

  const lastAi = useMemo(
    () => [...messages].reverse().find((m) => m.role === 'ai'),
    [messages]
  );

  const lastAiMessageId = lastAi?.id;

  const [chips, setChips] = useState(() => getReplyChips(script, null));

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    if (open && messages.length === 0 && script.welcome) {
      setScreenHistory(SCREEN_ID, [{ ...script.welcome, role: 'ai' }]);
    }
  }, [open, messages.length, setScreenHistory]);

  useEffect(() => {
    setChips(getReplyChips(script, lastAi));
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
      const { message } = findResponse(script, text);
      appendMessage(SCREEN_ID, { ...message, id: message.id || `ai-${Date.now()}` });
      setChips(getReplyChips(script, message));
      if (message.isGuardrail) {
        logAuditEvent({
          role: currentRole ? ROLE_LABELS[currentRole] : 'Community Member',
          eventType: 'PII decline',
          severity: 'medium',
          status: 'Logged',
          detail: 'Guardrail blocked PII lookup request',
        });
      }
    } finally {
      setTyping(false);
    }
  };

  const transcript = messages.map((m) => `${m.role.toUpperCase()}: ${m.text}`).join('\n');

  const openChat = () => setOpen(true);

  const handleAskCardKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openChat();
    }
  };

  return (
    <div className="mock-home">
      <UseCaseBadge number={1} />
      <section className="hero">
        <div className="hero-content">
          <PlaceholderSeal size={64} />
          <div>
            <h1 className="page-title" style={{ color: 'white' }}>Henrico County Public Schools</h1>
            <p style={{ color: 'rgba(255,255,255,0.9)', margin: 0 }}>
              Journey to 2030 — every student life-ready
            </p>
          </div>
        </div>
        <nav className="hero-nav" aria-label="Site sections">
          <a href="#about">About</a>
          <a href="#schools">Schools</a>
          <a href="#families">Families</a>
          <a href="#calendar">Calendar</a>
        </nav>
      </section>

      <section className="home-cards grid-3">
        <article className="card">
          <h3>Families</h3>
          <p>Enrollment, transportation, and engagement resources.</p>
        </article>
        <article className="card">
          <h3>Students</h3>
          <p>Academics, athletics, and career pathways.</p>
        </article>
        <article
          className="card ask-hcps-card"
          role="button"
          tabIndex={0}
          aria-label="Open Ask HCPS chat"
          onClick={openChat}
          onKeyDown={handleAskCardKeyDown}
        >
          <h3>Ask HCPS</h3>
          <p>Ask policy and calendar questions — powered by the HCPS GAI assistant.</p>
        </article>
      </section>

      <button
        ref={launcherRef}
        type="button"
        className="chat-launcher"
        aria-label="Ask HCPS"
        onClick={openChat}
      >
        <MessageCircle size={22} /> Ask HCPS
      </button>

      {open && (
        <div
          ref={chatWidgetRef}
          className="chat-widget"
          role="dialog"
          aria-modal="true"
          aria-label="HCPS chatbot"
          dir={isRtl(currentLanguage) ? 'rtl' : 'ltr'}
        >
          <div className="chat-widget-header">
            <strong>Ask HCPS</strong>
            <button type="button" className="btn-ghost chat-close-btn" aria-label="Close chat" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </div>
          <AIDisclosureBanner />
          <div className="chat-messages" aria-live="polite">
            {messages.map((m) => (
              <ChatBubble
                key={m.id}
                message={m}
                isLatestAiMessage={m.role === 'ai' && m.id === lastAiMessageId}
              />
            ))}
            {typing && <TypingIndicator />}
            <div ref={endRef} />
          </div>
          <div className="chat-widget-input">
            <ChatInput
              onSend={handleSend}
              suggestedPrompts={chips}
              disabled={typing}
              language={currentLanguage}
              placeholder={uiString('chatPlaceholder', currentLanguage)}
            />
          </div>
          <span hidden data-transcript={transcript} />
        </div>
      )}
    </div>
  );
}
