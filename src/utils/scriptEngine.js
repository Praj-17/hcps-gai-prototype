/**
 * Matches user input against suggested prompts and guardrail triggers.
 * Supports multi-turn conversation state for Socratic tutoring flows.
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

function inputMatches(input, triggerList) {
  return (triggerList || []).some((t) => input.includes(normalize(t)));
}

function enrichMessage(msg) {
  if (!msg) return msg;
  return {
    ...msg,
    modelVersion: msg.modelVersion || 'HCPS GAI Assistant v1.0',
    promptContext: msg.promptContext || 'Division knowledge base query with role-scoped context',
    provenance: msg.provenance || 'HCPS curated content library',
  };
}

function nextNonCorrectionIndex(turns, fromIndex) {
  for (let i = fromIndex + 1; i < turns.length; i += 1) {
    if (!turns[i]?.isCorrection) return i;
  }
  return null;
}

function findMultiTurn(convo, input, state) {
  const turns = convo.turns || [];
  if (!turns.length) return null;

  const convoId = convo.id || convo.triggers?.[0];

  if (state?.convoId === convoId && state.turnIndex != null) {
    const correction = turns.find(
      (t) => t.isCorrection && inputMatches(input, t.triggers || [])
    );
    if (correction) {
      return {
        message: enrichMessage(asAiMessage(correction.aiResponse)),
        conversationState: { convoId, turnIndex: state.turnIndex },
      };
    }

    const nextIdx = nextNonCorrectionIndex(turns, state.turnIndex);
    const nextTurn = nextIdx != null ? turns[nextIdx] : null;
    if (nextTurn && inputMatches(input, nextTurn.triggers || [])) {
      return {
        message: enrichMessage(asAiMessage(nextTurn.aiResponse)),
        conversationState: { convoId, turnIndex: nextIdx },
      };
    }

    if (convo.wrongStepResponse) {
      return {
        message: enrichMessage(asAiMessage(convo.wrongStepResponse)),
        conversationState: { convoId, turnIndex: state.turnIndex },
      };
    }
    return null;
  }

  const entryHit =
    inputMatches(input, convo.triggers || []) ||
    inputMatches(input, turns[0]?.triggers || []);

  if (entryHit) {
    return {
      message: enrichMessage(asAiMessage(turns[0].aiResponse)),
      conversationState: { convoId, turnIndex: 0 },
    };
  }
  return null;
}

export function findResponse(script, userText, conversationState = null) {
  const input = normalize(userText);

  if (script.guardrailTriggers?.some((t) => input.includes(normalize(t)))) {
    const guardrail = script.guardrailResponse || {
      id: `guardrail-${Date.now()}`,
      role: 'ai',
      text: "I can't access individual student records like grades or attendance. Please contact your child's school directly.",
      sourceTag: 'internal',
      sourceExcerpt: 'Privacy policy: AI assistants cannot access student PII.',
      lastUpdated: '2026-06-01',
      translations: {},
      isGuardrail: true,
    };
    return {
      message: enrichMessage({ ...guardrail, role: 'ai' }),
      conversationState: null,
    };
  }

  if (script.conversations) {
    if (conversationState?.convoId) {
      const active = script.conversations.find(
        (c) => (c.id || c.triggers?.[0]) === conversationState.convoId
      );
      if (active?.turns?.length) {
        const hit = findMultiTurn(active, input, conversationState);
        if (hit) return hit;
      }
    }

    for (const convo of script.conversations) {
      if (convo.turns?.length) {
        const hit = findMultiTurn(convo, input, conversationState);
        if (hit) return hit;
        continue;
      }

      if (inputMatches(input, convo.triggers || [])) {
        const msg = asAiMessage(convo.aiResponse);
        if (msg) {
          return {
            message: enrichMessage(msg),
            conversationState: null,
          };
        }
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
          const hit = findMultiTurn(convo, chip.en, conversationState);
          if (hit) return hit;
        }
        if (inputMatches(chip.en, convo.triggers || []) && convo.aiResponse) {
          return {
            message: enrichMessage(asAiMessage(convo.aiResponse)),
            conversationState: null,
          };
        }
      }
    }
  }

  if (script.messages) {
    const prompts = script.suggestedPrompts || [];
    const suggested = prompts.find((p) => {
      if (typeof p === 'string') {
        return normalize(p) === input || input.includes(normalize(p).slice(0, 20));
      }
      return normalize(p.en) === input || input.includes(normalize(p.en).slice(0, 20));
    });
    if (suggested) {
      const idx = prompts.indexOf(suggested);
      const msg = script.messages[Math.min(idx, script.messages.length - 1)];
      if (msg) {
        return {
          message: enrichMessage({ ...msg, role: 'ai' }),
          conversationState: null,
        };
      }
    }
  }

  return {
    message: enrichMessage({
      id: `fallback-${Date.now()}`,
      role: 'ai',
      text: script.fallbackText
        || "I can help with HCPS policies and general questions. Try one of the suggested topics below.",
      translations: script.fallbackTranslations || {},
      sourceTag: 'internal',
      sourceExcerpt: 'General assistant fallback — no matching knowledge base entry.',
      promptContext: 'No matching intent — general assistant mode',
      provenance: 'HCPS public knowledge base',
      lastUpdated: '2026-06-01',
      isFallback: true,
    }),
    conversationState: conversationState?.convoId ? conversationState : null,
  };
}

export function isRtl(language) {
  return language === 'ar' || language === 'prs';
}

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
