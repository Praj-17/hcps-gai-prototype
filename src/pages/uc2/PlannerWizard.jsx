import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import UseCaseBadge from '../../components/global/UseCaseBadge';
import { matchPlans } from '../../utils/plannerEngine';
import './PlannerWizard.css';

const STRENGTHS = ['Math', 'Science', 'English', 'Technology', 'Shop', 'Arts'];
const PATHS = ['4-year college', 'community college', 'trade/technical', 'military', 'undecided'];
const CAREERS = ['Health', 'Tech', 'Business', 'Arts', 'Skilled Trades'];

export default function PlannerWizard() {
  const [strengths, setStrengths] = useState([]);
  const [path, setPath] = useState('');
  const [careers, setCareers] = useState([]);
  const [done, setDone] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState('');

  const selections = useMemo(() => ({ strengths, path, careers }), [strengths, path, careers]);
  const matchedPlans = useMemo(() => (done ? matchPlans(selections) : []), [done, selections]);
  const activePlan = matchedPlans.find((p) => p.id === selectedPlanId) || matchedPlans[0];
  const canSubmit = strengths.length > 0 && Boolean(path);

  const toggle = (list, setList, item) => {
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  const reset = () => {
    setDone(false);
    setSelectedPlanId('');
    setStrengths([]);
    setPath('');
    setCareers([]);
  };

  const showPlan = () => {
    const plans = matchPlans(selections);
    setDone(true);
    setSelectedPlanId(plans[0]?.id || '');
  };

  return (
    <div className="planner-page">
      <UseCaseBadge number={2} />
      <div className="feature-page-header">
        <div>
          <h1 className="page-title">Academic & Career Planner</h1>
          <p className="page-subtitle">
            Answer each section below — we&apos;ll suggest pathways that match your choices.
          </p>
        </div>
        <Link to="/hub" className="back-btn">← All features</Link>
      </div>

      <div className="planner-stack">
        <section className="card planner-section" aria-labelledby="planner-strengths">
          <h2 id="planner-strengths">What subjects are you strongest in?</h2>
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
        </section>

        <section className="card planner-section" aria-labelledby="planner-path">
          <h2 id="planner-path">What are you interested in after high school?</h2>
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
        </section>

        <section className="card planner-section" aria-labelledby="planner-careers">
          <h2 id="planner-careers">Any career fields you&apos;re curious about?</h2>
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
        </section>

        <div className="planner-submit">
          <button
            type="button"
            className="btn btn-primary"
            disabled={!canSubmit}
            onClick={showPlan}
          >
            See my plan
          </button>
        </div>

        {done && activePlan && (
          <section className="card plan-summary" aria-labelledby="plan-heading">
            <h2 id="plan-heading">My Plan</h2>

            {matchedPlans.length > 1 && (
              <div className="plan-picker">
                <p className="plan-picker-label">Matching pathways for your selections — choose one:</p>
                <div className="chip-wrap" role="group" aria-label="Matching pathways">
                  {matchedPlans.map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      className={`chip ${activePlan.id === plan.id ? 'active' : ''}`}
                      onClick={() => setSelectedPlanId(plan.id)}
                    >
                      {plan.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="plan-outcome-title">{activePlan.title}</p>
            <p><strong>Career cluster:</strong> {activePlan.cluster}</p>
            {activePlan.solAlignments?.length > 0 && (
              <div className="sol-alignments">
                <strong>Virginia SOL alignment:</strong>
                <div className="chip-wrap" style={{ marginTop: '0.35rem' }}>
                  {activePlan.solAlignments.map((sol) => (
                    <span key={sol} className="sol-chip">{sol}</span>
                  ))}
                </div>
              </div>
            )}
            <h3>Recommended courses</h3>
            <ul>
              {activePlan.courses.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <h3>Next actions</h3>
            <ul>
              {activePlan.nextActions.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <div className="plan-actions">
              <button type="button" className="btn btn-secondary" onClick={() => window.print()}>
                Print plan
              </button>
              <button type="button" className="btn btn-secondary" onClick={reset}>
                Start over
              </button>
              <Link to="/hub" className="btn btn-primary">← All features</Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
