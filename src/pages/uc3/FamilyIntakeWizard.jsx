import { useState } from 'react';
import { Link } from 'react-router-dom';
import UseCaseBadge from '../../components/global/UseCaseBadge';
import { useAppState } from '../../context/AppStateContext';
import { t, isRtl } from '../../utils/i18n';
import family from '../../data/scripts/uc3_family.json';
import './FamilySupport.css';

const CATEGORIES = Object.keys(family.categories);

export default function FamilyIntakeWizard() {
  const { currentLanguage } = useAppState();
  const [category, setCategory] = useState('');
  const [followUp, setFollowUp] = useState('');
  const [done, setDone] = useState(false);

  const ui = family.uiTranslations[currentLanguage] || family.uiTranslations.en;
  const uiText = (key) => ui[key] || family.uiTranslations.en[key] || key;

  const categoryData = category ? family.categories[category] : null;
  const followUps = categoryData?.followUps || [];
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

  const resources = done ? categoryData?.resources || [] : [];

  const categoryLabel = (key) => {
    const data = family.categories[key];
    return t(data?.label, currentLanguage) || key;
  };

  const selectedFollowUp = followUps.find((f) => f.en === followUp);

  return (
    <div dir={isRtl(currentLanguage) ? 'rtl' : 'ltr'}>
      <UseCaseBadge number={3} />
      <div className="family-lang-hint">
        <div>
          <h1 className="page-title">{uiText('title')}</h1>
        </div>
        <div className="family-header-actions">
          <Link to="/hub" className="back-btn">{uiText('allFeatures')}</Link>
        </div>
      </div>
      <p className="page-subtitle">{uiText('subtitle')}</p>

      <div className="family-stack">
        <section className="card family-section" aria-labelledby="family-category">
          <h2 id="family-category">{uiText('step1')}</h2>
          <div className="chip-wrap">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip ${category === c ? 'active' : ''}`}
                onClick={() => selectCategory(c)}
              >
                {categoryLabel(c)}
              </button>
            ))}
          </div>
        </section>

        <section className="card family-section" aria-labelledby="family-followup">
          <h2 id="family-followup">{uiText('step2')}</h2>
          {!category ? (
            <p className="family-hint">{uiText('selectCategoryHint')}</p>
          ) : (
            <div className="chip-wrap">
              {followUps.map((f) => {
                const label = t(f, currentLanguage);
                const value = f.en;
                return (
                  <button
                    key={value}
                    type="button"
                    className={`chip ${followUp === value ? 'active' : ''}`}
                    onClick={() => {
                      setFollowUp(value);
                      setDone(false);
                    }}
                  >
                    {label}
                  </button>
                );
              })}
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
            {uiText('submit')}
          </button>
        </div>

        {done && (
          <section className="family-results" aria-labelledby="family-results-heading">
            <h2 id="family-results-heading" className="page-title" style={{ fontSize: '1.25rem' }}>
              {uiText('outputTitle')}
            </h2>
            <p className="page-subtitle">
              {categoryLabel(category)}
              {selectedFollowUp ? ` · ${t(selectedFollowUp, currentLanguage)}` : ''}
            </p>
            <div className="resource-list">
              {resources.map((r) => (
                <article key={r.title.en} className="card resource-card">
                  <span className={`badge ${r.type === 'division' ? 'badge-navy' : 'badge-green'}`}>
                    {r.type === 'division' ? uiText('divisionTag') : uiText('strategyTag')}
                  </span>
                  <h3>{t(r.title, currentLanguage)}</h3>
                  <p>{t(r.blurb, currentLanguage)}</p>
                </article>
              ))}
            </div>
            <button type="button" className="btn btn-secondary" style={{ marginTop: '1rem' }} onClick={reset}>
              {uiText('startOver')}
            </button>
          </section>
        )}
      </div>
    </div>
  );
}
