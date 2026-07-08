import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import planner from '../../data/scripts/uc2_planner.json';
import './PlannerWizard.css';

const STRENGTHS = ['Math', 'Science', 'English', 'Technology', 'Shop', 'Arts'];
const PATHS = ['4-year college', 'community college', 'trade/technical', 'military', 'undecided'];
const CAREERS = ['Health', 'Tech', 'Business', 'Arts', 'Skilled Trades'];

function matchOutcome(strengths, path, careers) {
  const scored = planner.outcomes.map((o) => {
    let score = 0;
    if (o.path === path) score += 3;
    score += o.strengths.filter((s) => strengths.includes(s)).length;
    score += o.careers.filter((c) => careers.includes(c)).length;
    return { o, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored[0]?.score > 0 ? scored[0].o : planner.outcomes.find((o) => o.id === 'default');
}

export default function PlannerWizard() {
  const [step, setStep] = useState(1);
  const [strengths, setStrengths] = useState([]);
  const [path, setPath] = useState('');
  const [careers, setCareers] = useState([]);
  const [done, setDone] = useState(false);

  const outcome = useMemo(() => matchOutcome(strengths, path, careers), [strengths, path, careers]);

  const toggle = (list, setList, item) => {
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  if (done && outcome) {
    const s = outcome.summary;
    return (
      <div className="planner-page">
        <h1 className="page-title">My Plan</h1>
        <p className="page-subtitle">Personalized pathway summary (demo lookup — not a live recommender).</p>
        <div className="card plan-summary">
          <h2>{s.title}</h2>
          <p><strong>Career cluster:</strong> {s.cluster}</p>
          <h3>Recommended courses</h3>
          <ul>
            {s.courses.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <h3>Next actions</h3>
          <ul>
            {s.nextActions.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <div className="plan-actions">
            <button type="button" className="btn btn-secondary" onClick={() => { setDone(false); setStep(1); }}>
              Start over
            </button>
            <Link to="/tutor" className="btn btn-primary">Back to Tutor</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="planner-page">
      <h1 className="page-title">Academic & Career Planner</h1>
      <p className="page-subtitle">Step {step} of 3</p>
      <div className="progress-bar" aria-hidden="true">
        <span style={{ width: `${(step / 3) * 100}%` }} />
      </div>

      <div className="card">
        {step === 1 && (
          <>
            <h2>What subjects are you strongest in?</h2>
            <div className="chip-wrap">
              {STRENGTHS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`chip ${strengths.includes(s) ? 'active' : ''}`}
                  onClick={() => toggle(strengths, setStrengths, s)}
                >
                  {s}
                </button>
              ))}
            </div>
            <button type="button" className="btn btn-primary" disabled={!strengths.length} onClick={() => setStep(2)}>
              Continue
            </button>
          </>
        )}
        {step === 2 && (
          <>
            <h2>What are you interested in after high school?</h2>
            <div className="chip-wrap">
              {PATHS.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={`chip ${path === p ? 'active' : ''}`}
                  onClick={() => setPath(p)}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="plan-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>Back</button>
              <button type="button" className="btn btn-primary" disabled={!path} onClick={() => setStep(3)}>
                Continue
              </button>
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <h2>Any career fields you&apos;re curious about?</h2>
            <div className="chip-wrap">
              {CAREERS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`chip ${careers.includes(c) ? 'active' : ''}`}
                  onClick={() => toggle(careers, setCareers, c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="plan-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setStep(2)}>Back</button>
              <button type="button" className="btn btn-primary" onClick={() => setDone(true)}>
                See my plan
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
