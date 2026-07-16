import { useState, useRef, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import AIDisclosureBanner from '../../components/global/AIDisclosureBanner';
import UseCaseBadge from '../../components/global/UseCaseBadge';
import ChatBubble from '../../components/global/ChatBubble';
import ChatInput from '../../components/global/ChatInput';
import TypingIndicator from '../../components/global/TypingIndicator';
import TrendChart from '../../components/dashboard/TrendChart';
import { useAppState } from '../../context/AppStateContext';
import { findResponse, getReplyChips, isRtl } from '../../utils/scriptEngine';
import { localizeNarrative, t, uiString } from '../../utils/i18n';
import { mockLatency } from '../../utils/mockLatency';
import script from '../../data/scripts/uc5_queries.json';
import './LeaderQuery.css';

const SCREEN_ID = 'uc5';

export default function InteractiveQueryChat() {
  const {
    currentLanguage,
    chatHistory,
    appendMessage,
    setScreenHistory,
    logAuditEvent,
    ROLE_LABELS,
    currentRole,
  } = useAppState();
  const [typing, setTyping] = useState(false);
  const [rootCause, setRootCause] = useState(null);
  const [activeSource, setActiveSource] = useState(null);
  const messages = chatHistory[SCREEN_ID] || [];
  const endRef = useRef(null);

  const lastAi = useMemo(
    () => [...messages].reverse().find((m) => m.role === 'ai'),
    [messages]
  );

  const lastAiMessageId = lastAi?.id;

  const [chips, setChips] = useState(() => getReplyChips(script, null));

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, rootCause]);

  useEffect(() => {
    if (messages.length === 0 && script.welcome) {
      setScreenHistory(SCREEN_ID, [{ ...script.welcome, role: 'ai' }]);
    }
  }, [messages.length, setScreenHistory]);

  useEffect(() => {
    setChips(getReplyChips(script, lastAi));
  }, [currentLanguage, lastAi]);

  const handleSend = async ({ text, translations, chipId }) => {
    setRootCause(null);
    setActiveSource(null);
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
      appendMessage(SCREEN_ID, { ...message, id: `${message.id}-${Date.now()}` });
      setChips(getReplyChips(script, message));
      if (message.isRootCause) {
        setRootCause(message);
        logAuditEvent({
          role: currentRole ? ROLE_LABELS[currentRole] : 'Division Leader',
          eventType: 'Root-cause query',
          severity: 'low',
          status: 'Logged',
          detail: message.scopeLabel || 'Division-wide root-cause analysis',
        });
      }
    } finally {
      setTyping(false);
    }
  };

  const narrative = rootCause ? localizeNarrative(rootCause, currentLanguage) : [];
  const chartTitle = rootCause?.scopeLabel
    ? `8th-grade math proficiency — ${rootCause.scopeLabel}`
    : '8th-grade math proficiency';

  return (
    <div dir={isRtl(currentLanguage) ? 'rtl' : 'ltr'}>
      <UseCaseBadge number={5} />
      <div className="feature-page-header">
        <div>
          <h1 className="page-title">Division Decision Support</h1>
          <p className="page-subtitle">Interactive querying and root-cause analysis for division leaders.</p>
        </div>
        <Link to="/hub" className="back-btn">← All features</Link>
      </div>
      <div className="leader-shell card">
        <AIDisclosureBanner />
        <div className="chat-messages leader-messages" aria-live="polite">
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
        <div style={{ padding: '0.75rem' }}>
          <ChatInput
            onSend={handleSend}
            suggestedPrompts={chips}
            disabled={typing}
            language={currentLanguage}
            placeholder={uiString('leaderPlaceholder', currentLanguage)}
          />
        </div>
      </div>

      {rootCause && (
        <section className="root-cause card" aria-labelledby="rc-heading">
          <h2 id="rc-heading">Root-cause analysis{rootCause.scopeLabel ? `: ${rootCause.scopeLabel}` : ''}</h2>
          {narrative.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <TrendChart
            title={chartTitle}
            type="line"
            data={rootCause.chart}
            xKey="period"
            yKey="score"
            height={220}
          />
          <h3>Contributing factors</h3>
          <ul className="factor-list">
            {(rootCause.factors || []).map((f) => (
              <li key={f.label}>
                <div className="factor-row">
                  <span>{t(f.translations ? { en: f.label, ...f.translations } : { en: f.label }, currentLanguage)}</span>
                  <strong>{f.weight}%</strong>
                </div>
                <div className="factor-bar"><span style={{ width: `${f.weight}%` }} /></div>
              </li>
            ))}
          </ul>
          <h3>Data sources</h3>
          <div className="source-chips">
            {(rootCause.sources || []).map((s) => (
              <button
                key={s.id}
                type="button"
                className={`chip ${activeSource === s.id ? 'active' : ''}`}
                onClick={() => setActiveSource(activeSource === s.id ? null : s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
          {activeSource && (
            <p className="source-desc">
              {rootCause.sources.find((s) => s.id === activeSource)?.description}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
