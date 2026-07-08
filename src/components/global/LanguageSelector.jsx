import { useAppState } from '../../context/AppStateContext';
import { Languages } from 'lucide-react';
import './LanguageSelector.css';

const OPTIONS = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'ar', label: 'العربية' },
  { code: 'prs', label: 'دری' },
  { code: 'pt', label: 'Português' },
  { code: 'vi', label: 'Tiếng Việt' },
];

export default function LanguageSelector() {
  const { currentLanguage, setCurrentLanguage } = useAppState();

  return (
    <label className="lang-selector">
      <Languages size={16} aria-hidden="true" />
      <span className="sr-only">Language</span>
      <select
        aria-label="Select language"
        value={currentLanguage}
        onChange={(e) => setCurrentLanguage(e.target.value)}
      >
        {OPTIONS.map((o) => (
          <option key={o.code} value={o.code}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
