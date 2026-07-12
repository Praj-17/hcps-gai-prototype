import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import KPITile from '../../components/dashboard/KPITile';
import TrendChart from '../../components/dashboard/TrendChart';
import DataTable from '../../components/dashboard/DataTable';
import ExportButton from '../../components/dashboard/ExportButton';
import UseCaseBadge from '../../components/global/UseCaseBadge';
import analytics from '../../data/mock/analytics.json';
import { useAppState } from '../../context/AppStateContext';
import './AdminAnalytics.css';

const ROLES = ['All', 'Community Member', 'Student', 'Parent / Guardian', 'Teacher / Staff', 'Building Administrator', 'Division Leader'];
const EVENTS = ['All', 'PII decline', 'Thumbs down', 'Escalated', 'Root-cause query', 'Tutor interaction', 'Export'];

export default function AdminAnalyticsDashboard() {
  const { allAuditRows, triageItems, updateTriageStatus } = useAppState();
  const [tab, setTab] = useState('audit');
  const [role, setRole] = useState('All');
  const [eventType, setEventType] = useState('All');
  const [range, setRange] = useState('30d');

  const filtered = useMemo(() => {
    const now = Date.now();
    const rangeMs =
      range === '7d'
        ? 7 * 24 * 60 * 60 * 1000
        : range === '90d'
          ? 90 * 24 * 60 * 60 * 1000
          : range === 'all'
            ? null
            : 30 * 24 * 60 * 60 * 1000;

    return allAuditRows.filter((row) => {
      if (role !== 'All' && row.role !== role) return false;
      if (eventType !== 'All' && row.eventType !== eventType) return false;
      if (rangeMs != null) {
        const ts = new Date(row.timestamp).getTime();
        if (Number.isNaN(ts) || now - ts > rangeMs) return false;
      }
      return true;
    });
  }, [allAuditRows, role, eventType, range]);

  const columns = [
    {
      key: 'timestamp',
      label: 'Timestamp',
      render: (r) => new Date(r.timestamp).toLocaleString(),
    },
    { key: 'role', label: 'Role' },
    { key: 'eventType', label: 'Event Type' },
    {
      key: 'severity',
      label: 'Severity',
      render: (r) => (
        <span className={`badge badge-${r.severity === 'high' ? 'red' : r.severity === 'medium' ? 'amber' : 'green'}`}>
          {r.severity}
        </span>
      ),
    },
    { key: 'status', label: 'Status' },
  ];

  const reviewQueue = triageItems.filter((item) => item.status !== 'Resolved');

  return (
    <div>
      <UseCaseBadge label="Governance & Audit (G6)" />
      <div className="admin-header">
        <div>
          <h1 className="page-title">Analytics & Audit</h1>
          <p className="page-subtitle">Usage monitoring, TRiSM oversight, and human review queue.</p>
        </div>
        <div className="admin-header-actions">
          <Link to="/hub" className="back-btn">← All features</Link>
          <ExportButton rows={filtered} filename="hcps-audit-export.csv" />
        </div>
      </div>

      <div className="admin-tabs" role="tablist" aria-label="Analytics views">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'audit'}
          className={tab === 'audit' ? 'active' : ''}
          onClick={() => setTab('audit')}
        >
          Audit log
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'review'}
          className={tab === 'review' ? 'active' : ''}
          onClick={() => setTab('review')}
        >
          Review queue ({reviewQueue.length})
        </button>
      </div>

      {tab === 'audit' && (
        <>
          <div className="grid-3" style={{ marginBottom: '1.25rem' }}>
            <KPITile label="Total Interactions (30d)" value={analytics.kpis.totalInteractions30d.toLocaleString()} accent="navy" />
            <KPITile label="Flagged Content Events" value={analytics.kpis.flaggedEvents} accent="warning" />
            <KPITile label="Avg. Satisfaction Score" value={analytics.kpis.avgSatisfaction} hint="out of 5" accent="success" />
            <KPITile label="Active Users Today" value={analytics.kpis.activeUsersToday.toLocaleString()} accent="teal" />
          </div>

          <TrendChart
            title="Usage by role"
            type="bar"
            data={analytics.usageByRole}
            xKey="role"
            yKey="interactions"
            colorByPoint
          />

          <div className="filter-bar card" style={{ margin: '1.25rem 0' }}>
            <label>
              Date range
              <select value={range} onChange={(e) => setRange(e.target.value)} aria-label="Date range">
                <option value="7d">7 days</option>
                <option value="30d">30 days</option>
                <option value="90d">90 days</option>
                <option value="all">All time</option>
              </select>
            </label>
            <label>
              Role
              <select value={role} onChange={(e) => setRole(e.target.value)} aria-label="Filter by role">
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
            <label>
              Event type
              <select value={eventType} onChange={(e) => setEventType(e.target.value)} aria-label="Filter by event type">
                {EVENTS.map((e) => (
                  <option key={e} value={e}>{e}</option>
                ))}
              </select>
            </label>
            <p className="filter-note">{filtered.length} events shown · Model: HCPS GAI Assistant v1.0</p>
          </div>

          <DataTable columns={columns} rows={filtered} />
        </>
      )}

      {tab === 'review' && (
        <section className="review-queue card" aria-labelledby="review-heading">
          <h2 id="review-heading">Human review queue</h2>
          <p className="page-subtitle">Flagged and escalated items awaiting staff action — Human Oversight and Control.</p>
          {reviewQueue.length === 0 ? (
            <p>No items pending review.</p>
          ) : (
            <ul className="review-list">
              {reviewQueue.map((item) => (
                <li key={item.triageId} className="review-item">
                  <div>
                    <strong>{item.eventType}</strong>
                    <span className="review-meta">{item.role} · {new Date(item.timestamp).toLocaleString()}</span>
                    <p>{item.detail || 'Flagged for human review'}</p>
                  </div>
                  <div className="review-actions">
                    {item.status === 'Escalated' && (
                      <button type="button" className="btn btn-secondary" onClick={() => updateTriageStatus(item.triageId, 'Under review')}>
                        Mark under review
                      </button>
                    )}
                    {item.status === 'Under review' && (
                      <button type="button" className="btn btn-primary" onClick={() => updateTriageStatus(item.triageId, 'Resolved')}>
                        Resolve
                      </button>
                    )}
                    <span className={`badge badge-${item.status === 'Escalated' ? 'red' : 'amber'}`}>{item.status}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
