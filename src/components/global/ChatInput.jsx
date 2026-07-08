import { useState } from 'react';
import { Send } from 'lucide-react';
import { localizeChips } from '../../utils/i18n';
import './ChatInput.css';

/**
 * @param {object} props
 * @param {(payload: { text: string, translations?: object, chipId?: string }) => void} props.onSend
 * @param {string[]|object[]} props.suggestedPrompts
 * @param {string} props.language
 */
export default function ChatInput({
  onSend,
  suggestedPrompts = [],
  disabled = false,
  placeholder = 'Type a message…',
  language = 'en',
}) {
  const [value, setValue] = useState('');
  const chips = localizeChips(suggestedPrompts, language);

  const submit = (payload) => {
    if (typeof payload === 'string') {
      const trimmed = payload.trim();
      if (!trimmed || disabled) return;
      onSend({ text: trimmed });
      setValue('');
      return;
    }
    if (!payload?.text?.trim() || disabled) return;
    onSend(payload);
    setValue('');
  };

  return (
    <div className="chat-input-wrap">
      {chips.length > 0 && (
        <div className="suggested-row" role="group" aria-label="Suggested prompts">
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              className="chip"
              disabled={disabled}
              onClick={() =>
                submit({
                  text: chip.trigger,
                  translations: {
                    es: chip.es,
                    ar: chip.ar,
                    prs: chip.prs,
                    pt: chip.pt,
                    vi: chip.vi,
                  },
                  chipId: chip.id,
                })
              }
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}
      <form
        className="chat-input-form"
        onSubmit={(e) => {
          e.preventDefault();
          submit(value);
        }}
      >
        <label className="sr-only" htmlFor="chat-input-field">
          Message
        </label>
        <input
          id="chat-input-field"
          type="text"
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit" className="btn btn-primary" disabled={disabled || !value.trim()} aria-label="Send">
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
