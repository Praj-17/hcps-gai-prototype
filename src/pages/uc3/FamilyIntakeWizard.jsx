import { useState } from 'react';
import { Link } from 'react-router-dom';
import UseCaseBadge from '../../components/global/UseCaseBadge';
import { useAppState } from '../../context/AppStateContext';
import family from '../../data/scripts/uc3_family.json';
import './FamilySupport.css';

const CATEGORIES = Object.keys(family.categories);

function pickLocalized(item, lang, field = 'en') {
  if (typeof item === 'string') return item;
  if (lang === 'vi' && item.vi) return item.vi;
  return item.en ?? item[field] ?? '';
}

export default function FamilyIntakeWizard() {
  const { currentLanguage, setCurrentLanguage } = useAppState();
  const [category, setCategory] = useState('');
  const [followUp, setFollowUp] = useState('');
  const [done, setDone] = useState(false);

  const vi = family.uiTranslations.vi;
  const t = (en, key) => (currentLanguage === 'vi' ? vi[key] || en : en);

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
    if (currentLanguage === 'vi' && data?.labelVi) return data.labelVi;
    return key;
  };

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
      <p className="page-subtitle">{t('Answer each section below — suggested resources appear at the end.', 'subtitle')}</p>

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
                {categoryLabel(c)}
              </button>
            ))}
          </div>
        </section>

        <section className="card family-section" aria-labelledby="family-followup">
          <h2 id="family-followup">{t('Tell us a bit more', 'step2')}</h2>
          {!category ? (
            <p className="family-hint">{t('Select a support type above to see follow-up options.', 'selectCategoryHint')}</p>
          ) : (
            <div className="chip-wrap">
              {followUps.map((f) => {
                const label = pickLocalized(f, currentLanguage);
                const value = f.en ?? f;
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
            {t('See resources', 'submit')}
          </button>
        </div>

        {done && (
          <section className="family-results" aria-labelledby="family-results-heading">
            <h2 id="family-results-heading" className="page-title" style={{ fontSize: '1.25rem' }}>
              {t('Suggested resources', 'outputTitle')}
            </h2>
            <p className="page-subtitle">
              {categoryLabel(category)}
              {followUp ? ` · ${pickLocalized(followUps.find((f) => (f.en ?? f) === followUp) || followUp, currentLanguage)}` : ''}
            </p>
            <div className="resource-list">
              {resources.map((r) => (
                <article key={r.title} className="card resource-card">
                  <span className={`badge ${r.type === 'division' ? 'badge-navy' : 'badge-green'}`}>
                    {r.type === 'division' ? t('Division-based', 'divisionTag') : t('Strategy', 'strategyTag')}
                  </span>
                  <h3>{currentLanguage === 'vi' && r.titleVi ? r.titleVi : r.title}</h3>
                  <p>{currentLanguage === 'vi' && r.blurbVi ? r.blurbVi : r.blurb}</p>
                </article>
              ))}
            </div>
            <button type="button" className="btn btn-secondary" style={{ marginTop: '1rem' }} onClick={reset}>
              {t('Start over', 'startOver')}
            </button>
          </section>
        )}
      </div>
    </div>
  );
}
