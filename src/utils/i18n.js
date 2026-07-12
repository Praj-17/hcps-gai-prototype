import en from '../data/i18n/en.json';
import es from '../data/i18n/es.json';
import ar from '../data/i18n/ar.json';
import prs from '../data/i18n/prs.json';
import pt from '../data/i18n/pt.json';
import vi from '../data/i18n/vi.json';

export const LANGS = ['en', 'es', 'ar', 'prs', 'pt', 'vi'];

const UI_STRINGS = { en, es, ar, prs, pt, vi };

/** Pick localized string from a map with en + language keys. */
export function t(map, lang) {
  if (!map) return '';
  if (lang === 'en' || !lang) return map.en ?? map.text ?? '';
  return map[lang] ?? map.en ?? map.text ?? '';
}

const FALLBACK_CAPTION = '(translation not available in demo)';

/** Localize a chat message with fallback metadata. */
export function localizeMessageResult(message, lang) {
  if (!message) return { text: '', usedFallback: false };
  const base = message.text ?? '';
  if (lang === 'en' || !lang) return { text: base, usedFallback: false };
  const translated = message.translations?.[lang];
  if (translated) return { text: translated, usedFallback: false };
  if (import.meta.env?.DEV) {
    console.warn('[i18n] missing translation', lang, message.id ?? base.slice(0, 40));
  }
  return { text: base, usedFallback: true };
}

/** Localize a chat message (user or AI). Falls back to English. */
export function localizeMessage(message, lang) {
  return localizeMessageResult(message, lang).text;
}

export function translationFallbackCaption(lang) {
  if (lang === 'en' || !lang) return '';
  const pack = UI_STRINGS[lang] || UI_STRINGS.en;
  return pack.translationFallback ?? UI_STRINGS.en.translationFallback ?? FALLBACK_CAPTION;
}

/** Normalize chip definitions: string[] or { id, en, es, ... }[] */
export function normalizeChips(chips) {
  if (!chips?.length) return [];
  return chips.map((chip, i) => {
    if (typeof chip === 'string') {
      return { id: `chip-${i}`, en: chip };
    }
    return chip;
  });
}

/** Display labels for chips in the selected language. */
export function localizeChips(chips, lang) {
  return normalizeChips(chips).map((chip) => ({
    ...chip,
    label: t(chip, lang),
    trigger: chip.en ?? chip.text ?? '',
  }));
}

/** Build translations map from a chip object (for user messages). */
export function chipTranslations(chip) {
  if (!chip || typeof chip === 'string') return {};
  const out = {};
  LANGS.forEach((code) => {
    if (code !== 'en' && chip[code]) out[code] = chip[code];
  });
  return out;
}

/** Find chip object by display label or English trigger. */
export function findChip(chips, labelOrTrigger) {
  const norm = (labelOrTrigger || '').toLowerCase().trim();
  return normalizeChips(chips).find(
    (c) =>
      c.en?.toLowerCase() === norm ||
      c.id === labelOrTrigger ||
      LANGS.some((l) => c[l]?.toLowerCase() === norm)
  );
}

export function uiString(key, lang) {
  const pack = UI_STRINGS[lang] || UI_STRINGS.en;
  return pack[key] ?? UI_STRINGS.en[key] ?? key;
}

export function isRtl(lang) {
  return lang === 'ar' || lang === 'prs';
}

/** Localize narrative paragraphs array on root-cause messages. */
export function localizeNarrative(message, lang) {
  if (!message?.narrative) return [];
  if (lang === 'en' || !message.narrativeTranslations?.[lang]) {
    return message.narrative;
  }
  return message.narrativeTranslations[lang];
}
