import { Link } from 'react-router-dom';
import KPITile from '../../components/dashboard/KPITile';
import TrendChart from '../../components/dashboard/TrendChart';
import scheduleData from '../../data/mock/schedule.json';

export default function DataAnalysisDashboard() {
  const { kpis, enrollmentByDept, atRiskTrend } = scheduleData;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="page-title">Schedule Data Analysis</h1>
          <p className="page-subtitle">Enrollment balance and at-risk indicators (demo).</p>
        </div>
        <Link to="/schedule" className="btn btn-secondary">← Schedule Builder</Link>
      </div>
      <div className="grid-3" style={{ marginBottom: '1.25rem' }}>
        <KPITile label="Total Enrollment" value={kpis.enrollment.toLocaleString()} />
        <KPITile label="Sections at Capacity" value={kpis.sectionsAtCapacity} />
        <KPITile label="Avg. Class Size" value={kpis.avgClassSize} />
        <KPITile label="At-Risk Students Flagged" value={kpis.atRiskFlagged} />
      </div>
      <div className="grid-2">
        <TrendChart
          title="Course sections by department"
          type="bar"
          data={enrollmentByDept}
          xKey="dept"
          yKey="sections"
        />
        <TrendChart
          title="At-risk indicator trend"
          type="line"
          data={atRiskTrend}
          xKey="month"
          yKey="count"
        />
      </div>
    </div>
  );
}
