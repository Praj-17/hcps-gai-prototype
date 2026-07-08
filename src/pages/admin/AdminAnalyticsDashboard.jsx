import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import KPITile from '../../components/dashboard/KPITile';
import TrendChart from '../../components/dashboard/TrendChart';
import DataTable from '../../components/dashboard/DataTable';
import ExportButton from '../../components/dashboard/ExportButton';
import analytics from '../../data/mock/analytics.json';
import auditLog from '../../data/mock/audit_log.json';
import './AdminAnalytics.css';

const ROLES = ['All', ...new Set(auditLog.map((r) => r.role))];
const EVENTS = ['All', ...new Set(auditLog.map((r) => r.eventType))];

export default function AdminAnalyticsDashboard() {
  const [role, setRole] = useState('All');
  const [eventType, setEventType] = useState('All');
  const [range, setRange] = useState('30d');

  const filtered = useMemo(() => {
    return auditLog.filter((row) => {
      if (role !== 'All' && row.role !== role) return false;
      if (eventType !== 'All' && row.eventType !== eventType) return false;
      return true;
    });
  }, [role, eventType]);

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

  return (
    <div>
      <div className="admin-header">
        <div>
          <h1 className="page-title">Analytics & Audit</h1>
          <p className="page-subtitle">Usage monitoring and flagged content (demo mock data).</p>
        </div>
        <div className="admin-header-actions">
          <Link to="/hub" className="back-btn">← All features</Link>
          <ExportButton rows={filtered} filename="hcps-audit-demo.csv" />
        </div>
      </div>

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
          <select value={range} onChange={(e) => setRange(e.target.value)}>
            <option value="7d">7 days</option>
            <option value="30d">30 days</option>
            <option value="90d">90 days</option>
          </select>
        </label>
        <label>
          Role
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </label>
        <label>
          Event type
          <select value={eventType} onChange={(e) => setEventType(e.target.value)}>
            {EVENTS.map((e) => (
              <option key={e} value={e}>{e}</option>
            ))}
          </select>
        </label>
        <p className="filter-note">Filters apply client-side to bundled JSON ({filtered.length} rows). Range preset is UI-only for the demo.</p>
      </div>

      <DataTable columns={columns} rows={filtered} />
      <p style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--color-gray-600)' }}>
        Model version tag (G5): GAI-Prototype v1.0 (mock) — ties to TRiSM / monitoring narrative.
      </p>
    </div>
  );
}
