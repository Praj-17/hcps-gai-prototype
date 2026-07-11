import { useState } from 'react';
import { Link } from 'react-router-dom';
import UseCaseBadge from '../../components/global/UseCaseBadge';
import { useAppState } from '../../context/AppStateContext';
import family from '../../data/scripts/uc3_family.json';
import './FamilySupport.css';

const CATEGORIES = Object.keys(family.categories);

export default function FamilyIntakeWizard() {
  const { currentLanguage, setCurrentLanguage } = useAppState();
  const [category, setCategory] = useState('');
  const [followUp, setFollowUp] = useState('');
  const [done, setDone] = useState(false);

  const vi = family.uiTranslations.vi;
  const t = (en, key) => (currentLanguage === 'vi' ? vi[key] || en : en);

  const followUps = category ? family.categories[category]?.followUps || [] : [];
  const canSubmit = Boolean(category && followUp);

  const reset = () => {
    setDone(false);
    setCategory('');
    setFollowUp('');
  };

  const showResources = () => {
    if (!canSubmit) return;
    setDone(true);
  };

  const selectCategory = (c) => {
    setCategory(c);
    setFollowUp('');
    setDone(false);
  };

  const resources = done ? family.categories[category]?.resources || [] : [];

  return (
    <div>
      <UseCaseBadge number={3} />
      <div className="family-lang-hint">
        <div>
          <h1 className="page-title">{t('Family Support', 'title')}</h1>
        </div>
        <div className="family-header-actions">
          <Link to="/hub" className="back-btn">← All features</Link>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setCurrentLanguage(currentLanguage === 'vi' ? 'en' : 'vi')}
          >
            {currentLanguage === 'vi' ? 'English' : 'Tiếng Việt'}
          </button>
        </div>
      </div>
      <p className="page-subtitle">
        Answer each section below — suggested resources appear at the end.
      </p>

      <div className="family-stack">
        <section className="card family-section" aria-labelledby="family-category">
          <h2 id="family-category">{t('What kind of support are you looking for?', 'step1')}</h2>
          <div className="chip-wrap">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip ${category === c ? 'active' : ''}`}
                onClick={() => selectCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </section>

        <section className="card family-section" aria-labelledby="family-followup">
          <h2 id="family-followup">{t('Tell us a bit more', 'step2')}</h2>
          {!category ? (
            <p className="family-hint">Select a support type above to see follow-up options.</p>
          ) : (
            <div className="chip-wrap">
              {followUps.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`chip ${followUp === f ? 'active' : ''}`}
                  onClick={() => {
                    setFollowUp(f);
                    setDone(false);
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          )}
        </section>

        <div className="family-submit">
          <button
            type="button"
            className="btn btn-primary"
            disabled={!canSubmit}
            onClick={showResources}
          >
            {t('See resources', 'submit')}
          </button>
        </div>

        {done && (
          <section className="family-results" aria-labelledby="family-results-heading">
            <h2 id="family-results-heading" className="page-title" style={{ fontSize: '1.25rem' }}>
              {t('Suggested resources', 'outputTitle')}
            </h2>
            <p className="page-subtitle">
              {category}
              {followUp ? ` · ${followUp}` : ''}
            </p>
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
            <button type="button" className="btn btn-secondary" style={{ marginTop: '1rem' }} onClick={reset}>
              Start over
            </button>
          </section>
        )}
      </div>
    </div>
  );
}
