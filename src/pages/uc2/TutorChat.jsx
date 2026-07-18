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

const GRADE_BANDS = [
  { id: 'elementary', labelKey: 'gradeBandElementary' },
  { id: 'middle', labelKey: 'gradeBandMiddle' },
  { id: 'high', labelKey: 'gradeBandHigh' },
];

const BAND_WELCOME = {
  elementary: 'Hi! I\'m your study coach for grades K–5. Ask a homework question and I\'ll guide you step by step — I won\'t just give you the answer.',
  middle: 'Hi! I\'m your study coach for middle school. Ask a homework question and I\'ll guide you step by step — I won\'t just give you the answer.',
  high: 'Hi! I\'m your study coach for high school. Ask a homework question and I\'ll guide you step by step — I won\'t just give you the answer.',
};

/** SOL chips must match the selected grade band (never leak a higher-grade label). */
const BAND_SOL_TAGS = {
  elementary: {
    default: 'SOL K–5 Math & ELA foundations',
    math: 'SOL 5.4 — Patterns & Equations (Grade 5)',
    science: 'SOL 4.4 — Living Systems (Grade 4)',
    ela: 'SOL 4.5 — Reading & Theme (Grade 4)',
  },
  middle: {
    default: 'SOL 6–8 Math & Science',
    math: 'SOL 8.14 — Expressions & Equations (Grade 8)',
    science: 'SOL LS.5 — Photosynthesis (Life Science)',
    ela: 'SOL 7.5 — Reading & Theme (Grade 7)',
  },
  high: {
    default: 'SOL A.1 — Algebra I (Grade 8–9)',
    math: 'SOL A.1 — Expressions & Equations (Algebra I)',
    science: 'SOL BIO.2 — Photosynthesis (Biology)',
    ela: 'SOL E9.4 — Theme & Analysis (English 9)',
  },
};

function subjectFromConvo(convoId, messageId) {
  const key = `${convoId || ''} ${messageId || ''}`.toLowerCase();
  if (key.includes('math') || key.includes('tutor-m')) return 'math';
  if (key.includes('science') || key.includes('tutor-s')) return 'science';
  if (key.includes('ela') || key.includes('tutor-e')) return 'ela';
  return 'default';
}

function solTagForBand(bandId, subject = 'default') {
  const band = BAND_SOL_TAGS[bandId] || BAND_SOL_TAGS.high;
  return band[subject] || band.default;
}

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
  const [gradeBand, setGradeBand] = useState(null);
  const [typing, setTyping] = useState(false);
  const messages = chatHistory[SCREEN_ID] || [];
  const endRef = useRef(null);

  const lastAi = useMemo(
    () => [...messages].reverse().find((m) => m.role === 'ai'),
    [messages]
  );

  const lastAiMessageId = lastAi?.id;

  const [extraChips, setExtraChips] = useState(() => getReplyChips(script, null));

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    setExtraChips(getReplyChips(script, lastAi));
  }, [currentLanguage, lastAi]);

  const startBand = (bandId) => {
    setGradeBand(bandId);
    const welcome = {
      ...script.welcome,
      text: BAND_WELCOME[bandId] || script.welcome.text,
      role: 'ai',
      solTag: solTagForBand(bandId),
    };
    setScreenHistory(SCREEN_ID, [welcome]);
    setScreenConversationState(SCREEN_ID, null);
  };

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
      const subject = subjectFromConvo(newState?.convoId, message?.id);
      const stamped = {
        ...message,
        id: `${message.id}-${Date.now()}`,
        solTag: solTagForBand(gradeBand, subject),
      };
      appendMessage(SCREEN_ID, stamped);
      setExtraChips(getReplyChips(script, stamped));
      logAuditEvent({
        role: currentRole ? ROLE_LABELS[currentRole] : 'Student',
        eventType: 'Tutor interaction',
        severity: 'low',
        status: 'Logged',
        detail: `Socratic tutor (${gradeBand}): ${chipId || text.slice(0, 40)}`,
      });
    } finally {
      setTyping(false);
    }
  };

  if (!gradeBand) {
    return (
      <div className="tutor-page">
        <UseCaseBadge number={2} />
        <div className="tutor-header-row">
          <div>
            <h1 className="page-title">GAI Tutor</h1>
            <p className="page-subtitle">Choose your grade band to begin Socratic homework help.</p>
          </div>
          <Link to="/hub" className="back-btn">
            ← All features
          </Link>
        </div>
        <section className="card grade-band-picker" aria-labelledby="grade-band-heading">
          <h2 id="grade-band-heading">{uiString('gradeBandTitle', currentLanguage)}</h2>
          <div className="chip-wrap">
            {GRADE_BANDS.map((band) => (
              <button
                key={band.id}
                type="button"
                className="chip"
                onClick={() => startBand(band.id)}
              >
                {uiString(band.labelKey, currentLanguage)}
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="tutor-page" dir={isRtl(currentLanguage) ? 'rtl' : 'ltr'}>
      <UseCaseBadge number={2} />
      <div className="tutor-header-row">
        <div>
          <h1 className="page-title">GAI Tutor</h1>
          <p className="page-subtitle">
            Socratic homework help — {uiString(GRADE_BANDS.find((b) => b.id === gradeBand)?.labelKey || 'gradeBandHigh', currentLanguage)}
          </p>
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
