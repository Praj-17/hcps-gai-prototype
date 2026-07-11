import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import TrendChart from '../../components/dashboard/TrendChart';
import UseCaseBadge from '../../components/global/UseCaseBadge';
import students from '../../data/mock/students.json';
import interventions from '../../data/scripts/uc3_staff.json';
import './StaffInsights.css';

export default function StaffInsightSearch() {
  const [query, setQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(null);
  const [planOpen, setPlanOpen] = useState(false);

  const grades = useMemo(
    () => [...new Set(students.map((s) => s.grade))].sort((a, b) => a - b),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter((s) => {
      if (gradeFilter !== 'all' && s.grade !== Number(gradeFilter)) return false;
      if (q && !s.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, gradeFilter]);

  const selected = students.find((s) => s.id === selectedId);

  if (selected) {
    const actions =
      interventions.interventions[selected.interventionKey] || interventions.interventions.default;
    return (
      <div>
        <UseCaseBadge number={3} />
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
            title="Quiz score trend"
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
          <div className="card intervention-plan" style={{ marginTop: '1rem', borderLeft: '4px solid var(--color-hcps-teal-500)' }}>
            <h3>Suggested intervention plan</h3>
            <ul className="intervention-list">
              {actions.map((a) => (
                <li key={a.action}>
                  <span>{a.action}</span>
                  <em className="intervention-citation">{a.citation}</em>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <UseCaseBadge number={3} />
      <div className="feature-page-header">
        <div>
          <h1 className="page-title">Student Academic Insights</h1>
          <p className="page-subtitle">Search the student roster by name or filter by grade.</p>
        </div>
        <Link to="/hub" className="back-btn">← All features</Link>
      </div>

      <div className="staff-filters">
        <label className="search-label">
          Search student by name
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Alex Rivera"
          />
        </label>

        <div className="grade-filter" role="group" aria-label="Filter by grade">
          <span className="grade-filter-label">Class / grade</span>
          <div className="chip-wrap">
            <button
              type="button"
              className={`chip ${gradeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setGradeFilter('all')}
            >
              All grades
            </button>
            {grades.map((g) => (
              <button
                key={g}
                type="button"
                className={`chip ${gradeFilter === String(g) ? 'active' : ''}`}
                onClick={() => setGradeFilter(String(g))}
              >
                Grade {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="student-list">
        {filtered.length === 0 ? (
          <p className="empty-roster">No students match your search or grade filter.</p>
        ) : (
          filtered.map((s) => (
            <button key={s.id} type="button" className="student-row card" onClick={() => setSelectedId(s.id)}>
              <strong>{s.name}</strong>
              <span>Grade {s.grade} · {s.school}</span>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
