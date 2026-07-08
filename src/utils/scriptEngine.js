/**
 * Matches user input against suggested prompts and guardrail triggers.
 * Returns a scripted message object or a polite fallback.
 */

import { normalizeChips } from './i18n';

function normalize(text) {
  return (text || '').toLowerCase().trim();
}

function asAiMessage(aiResponse, fallbackId) {
  if (!aiResponse || typeof aiResponse !== 'object') {
    return null;
  }
  return {
    ...aiResponse,
    id: aiResponse.id || fallbackId || `ai-${Date.now()}`,
    role: 'ai',
  };
}

/** Collect all trigger strings including localized chip variants. */
function allTriggers(script) {
  const triggers = new Set();
  const add = (t) => {
    if (t) triggers.add(normalize(t));
  };

  (script.guardrailTriggers || []).forEach(add);
  (script.suggestedPrompts || []).forEach((p) => {
    if (typeof p === 'string') add(p);
    else normalizeChips([p]).forEach((c) => {
      add(c.en);
      ['es', 'ar', 'prs', 'pt', 'vi'].forEach((lang) => add(c[lang]));
    });
  });
  (script.localizedChips || []).forEach((c) => {
    normalizeChips([c]).forEach((chip) => {
      add(chip.en);
      ['es', 'ar', 'prs', 'pt', 'vi'].forEach((lang) => add(chip[lang]));
    });
  });

  (script.conversations || []).forEach((convo) => {
    (convo.triggers || []).forEach(add);
    (convo.turns || []).forEach((turn) => {
      (turn.triggers || []).forEach(add);
      const replies = turn.aiResponse?.localizedSuggestedReplies || [];
      normalizeChips(replies).forEach((chip) => {
        add(chip.en);
        ['es', 'ar', 'prs', 'pt', 'vi'].forEach((lang) => add(chip[lang]));
      });
      (turn.aiResponse?.suggestedReplies || []).forEach(add);
    });
    const replies = convo.aiResponse?.localizedSuggestedReplies || [];
    normalizeChips(replies).forEach((chip) => {
      add(chip.en);
      ['es', 'ar', 'prs', 'pt', 'vi'].forEach((lang) => add(chip[lang]));
    });
  });

  return triggers;
}

function inputMatches(input, triggerList) {
  return triggerList.some((t) => input.includes(normalize(t)));
}

export function findResponse(script, userText) {
  const input = normalize(userText);

  if (script.guardrailTriggers?.some((t) => input.includes(normalize(t)))) {
    return script.guardrailResponse || {
      id: `guardrail-${Date.now()}`,
      role: 'ai',
      text: "I can't access individual student records like grades or attendance. Please contact your child's school directly.",
      sourceTag: 'internal',
      sourceExcerpt: 'Privacy policy: AI assistants cannot access student PII.',
      lastUpdated: '2026-06-01',
      translations: {},
      isGuardrail: true,
    };
  }

  if (script.conversations) {
    for (const convo of script.conversations) {
      if (convo.turns?.length) {
        const step = convo.turns.find((t) => inputMatches(input, t.triggers || []));
        if (step) {
          const msg = asAiMessage(step.aiResponse);
          if (msg) return msg;
        }
        const convoHit = inputMatches(input, convo.triggers || []);
        if (convoHit && convo.turns[0]?.aiResponse) {
          const msg = asAiMessage(convo.turns[0].aiResponse);
          if (msg) return msg;
        }
        continue;
      }

      if (inputMatches(input, convo.triggers || [])) {
        const msg = asAiMessage(convo.aiResponse);
        if (msg) return msg;
      }
    }
  }

  const chipSources = [
    ...(script.localizedChips || []),
    ...(script.suggestedPrompts || []).filter((p) => typeof p === 'object'),
  ];
  for (const chip of normalizeChips(chipSources)) {
    const langs = ['en', 'es', 'ar', 'prs', 'pt', 'vi'];
    if (langs.some((l) => normalize(chip[l]) === input || input.includes(normalize(chip[l] || '')))) {
      for (const convo of script.conversations || []) {
        if (convo.turns?.length && inputMatches(chip.en, convo.triggers || [])) {
          const msg = asAiMessage(convo.turns[0].aiResponse);
          if (msg) return msg;
        }
        if (inputMatches(chip.en, convo.triggers || []) && convo.aiResponse) {
          return asAiMessage(convo.aiResponse);
        }
      }
    }
  }

  if (script.messages) {
    const prompts = script.suggestedPrompts || [];
    const suggested = prompts.find((p, idx) => {
      if (typeof p === 'string') {
        return normalize(p) === input || input.includes(normalize(p).slice(0, 20));
      }
      return normalize(p.en) === input || input.includes(normalize(p.en).slice(0, 20));
    });
    if (suggested) {
      const idx = prompts.indexOf(suggested);
      const msg = script.messages[Math.min(idx, script.messages.length - 1)];
      if (msg) return { ...msg, role: 'ai' };
    }
  }

  return {
    id: `fallback-${Date.now()}`,
    role: 'ai',
    text: script.fallbackText
      || "I can help with HCPS policies and general questions. Try one of the suggested topics below.",
    translations: script.fallbackTranslations || {},
    sourceTag: 'internal',
    sourceExcerpt: 'Demo fallback response — no matching script found.',
    lastUpdated: '2026-06-01',
    isFallback: true,
  };
}

/** @deprecated use localizeMessage from i18n.js */
export function getLocalizedText(message, language) {
  if (!message) return '';
  if (language === 'en' || !message.translations) return message.text;
  return message.translations[language] || message.text;
}

export function isRtl(language) {
  return language === 'ar' || language === 'prs';
}

/** Reply chips for the latest AI message or script defaults. */
export function getReplyChips(script, lastAiMessage) {
  if (lastAiMessage?.localizedSuggestedReplies?.length) {
    return lastAiMessage.localizedSuggestedReplies;
  }
  if (lastAiMessage?.suggestedReplies?.length) {
    return lastAiMessage.suggestedReplies;
  }
  if (script.localizedChips?.length) return script.localizedChips;
  return script.suggestedPrompts || [];
}
