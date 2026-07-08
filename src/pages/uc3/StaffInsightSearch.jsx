import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import TrendChart from '../../components/dashboard/TrendChart';
import students from '../../data/mock/students.json';
import interventions from '../../data/scripts/uc3_staff.json';
import './StaffInsights.css';

export default function StaffInsightSearch() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [planOpen, setPlanOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter((s) => s.name.toLowerCase().includes(q));
  }, [query]);

  const selected = students.find((s) => s.id === selectedId);

  if (selected) {
    const actions =
      interventions.interventions[selected.interventionKey] || interventions.interventions.default;
    return (
      <div>
        <button type="button" className="btn btn-ghost" onClick={() => { setSelectedId(null); setPlanOpen(false); }}>
          ← Back to search
        </button>
        <div className="card student-header">
          <div>
            <h1 className="page-title">{selected.name}</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>
              Grade {selected.grade} · {selected.school}
            </p>
          </div>
        </div>
        <h2 style={{ fontSize: '1.1rem', margin: '1.25rem 0 0.65rem' }}>Early-warning indicators</h2>
        <div className="flag-row">
          {selected.flags.map((f) => (
            <span key={f.label} className={`badge badge-${f.severity === 'green' ? 'green' : f.severity === 'red' ? 'red' : 'amber'}`}>
              {f.severity !== 'green' && '⚠ '}
              {f.label}
            </span>
          ))}
        </div>
        <div style={{ marginTop: '1.25rem' }}>
          <TrendChart
            title="Quiz score trend (demo)"
            type="line"
            data={selected.quizScores}
            xKey="label"
            yKey="score"
          />
        </div>
        <div style={{ marginTop: '1rem' }}>
          <button type="button" className="btn btn-primary" onClick={() => setPlanOpen(true)}>
            Generate Suggested Intervention Plan
          </button>
        </div>
        {planOpen && (
          <div className="card" style={{ marginTop: '1rem', borderLeft: '4px solid var(--color-hcps-teal-500)' }}>
            <h3>Suggested intervention plan</h3>
            <ul>
              {actions.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Student Academic Insights</h1>
      <p className="page-subtitle">Search the synthetic roster (demo — no real student data).</p>
      <label className="search-label">
        Search student by name
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. Alex Rivera"
        />
      </label>
      <div className="student-list">
        {filtered.map((s) => (
          <button key={s.id} type="button" className="student-row card" onClick={() => setSelectedId(s.id)}>
            <strong>{s.name}</strong>
            <span>Grade {s.grade} · {s.school}</span>
          </button>
        ))}
      </div>
      <p style={{ marginTop: '1rem' }}>
        <Link to="/">Switch role</Link> to explore family support as a parent.
      </p>
    </div>
  );
}
