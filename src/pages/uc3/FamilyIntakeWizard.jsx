import { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import family from '../../data/scripts/uc3_family.json';
import './FamilySupport.css';

const CATEGORIES = Object.keys(family.categories);

export default function FamilyIntakeWizard() {
  const { currentLanguage, setCurrentLanguage } = useAppState();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState('');
  const [followUp, setFollowUp] = useState('');
  const [done, setDone] = useState(false);

  const vi = family.uiTranslations.vi;
  const t = (en, key) => (currentLanguage === 'vi' ? vi[key] || en : en);

  if (done) {
    const resources = family.categories[category]?.resources || [];
    return (
      <div>
        <h1 className="page-title">{t('Suggested resources', 'outputTitle')}</h1>
        <p className="page-subtitle">{category}{followUp ? ` · ${followUp}` : ''}</p>
        <div className="resource-list">
          {resources.map((r) => (
            <article key={r.title} className="card resource-card">
              <span className={`badge ${r.type === 'division' ? 'badge-navy' : 'badge-green'}`}>
                {r.type === 'division' ? 'Division-based' : 'Strategy'}
              </span>
              <h3>{r.title}</h3>
              <p>{r.blurb}</p>
            </article>
          ))}
        </div>
        <button type="button" className="btn btn-secondary" style={{ marginTop: '1rem' }} onClick={() => { setDone(false); setStep(1); }}>
          Start over
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="family-lang-hint">
        <h1 className="page-title">{t('Family Support', 'title')}</h1>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setCurrentLanguage(currentLanguage === 'vi' ? 'en' : 'vi')}
        >
          {currentLanguage === 'vi' ? 'English' : 'Tiếng Việt (demo)'}
        </button>
      </div>
      <p className="page-subtitle">Step {step} of 2</p>
      <div className="progress-bar"><span style={{ width: `${(step / 2) * 100}%` }} /></div>

      <div className="card">
        {step === 1 && (
          <>
            <h2>{t('What kind of support are you looking for?', 'step1')}</h2>
            <div className="chip-wrap">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`chip ${category === c ? 'active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <button type="button" className="btn btn-primary" disabled={!category} onClick={() => setStep(2)}>
              Continue
            </button>
          </>
        )}
        {step === 2 && (
          <>
            <h2>{t('Tell us a bit more', 'step2')}</h2>
            <div className="chip-wrap">
              {(family.categories[category]?.followUps || []).map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`chip ${followUp === f ? 'active' : ''}`}
                  onClick={() => setFollowUp(f)}
                >
                  {f}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>Back</button>
              <button type="button" className="btn btn-primary" disabled={!followUp} onClick={() => setDone(true)}>
                {t('See resources', 'submit')}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
