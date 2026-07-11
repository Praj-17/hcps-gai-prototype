import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useMemo } from 'react';
import KPITile from '../../components/dashboard/KPITile';
import TrendChart, { CHART_COLORS } from '../../components/dashboard/TrendChart';
import UseCaseBadge from '../../components/global/UseCaseBadge';
import ConnectedSourcesStrip from '../../components/global/ConnectedSourcesStrip';
import scheduleData from '../../data/mock/schedule.json';
import './DataAnalysis.css';

export default function DataAnalysisDashboard() {
  const {
    kpis,
    enrollmentByDept,
    atRiskTrend,
    periodLoad,
    roomUtilization,
    capacityBands,
    attendanceByGrade,
    sections,
  } = scheduleData;

  const teacherLoad = useMemo(() => {
    const tally = {};
    (sections || []).forEach((s) => {
      if (!s.teacher || s.teacher === 'Staff Rotation') return;
      tally[s.teacher] = (tally[s.teacher] || 0) + 1;
    });
    return Object.entries(tally)
      .map(([teacher, sectionsCount]) => ({ teacher, sections: sectionsCount }))
      .sort((a, b) => b.sections - a.sections)
      .slice(0, 8);
  }, [sections]);

  const openConflicts = (sections || []).filter((s) => s.conflict).length;

  return (
    <div className="analysis-page">
      <UseCaseBadge number={4} />
      <ConnectedSourcesStrip />
      <div className="analysis-header">
        <div>
          <h1 className="page-title">Schedule Data Analysis</h1>
          <p className="page-subtitle">Enrollment balance, capacity, and early-warning indicators.</p>
        </div>
        <Link to="/hub" className="back-btn">
          <ArrowLeft size={16} aria-hidden="true" />
          All features
        </Link>
      </div>

      <div className="analysis-kpis">
        <KPITile label="Total Enrollment" value={kpis.enrollment.toLocaleString()} accent="navy" />
        <KPITile label="Sections at Capacity" value={kpis.sectionsAtCapacity} accent="warning" />
        <KPITile label="Avg. Class Size" value={kpis.avgClassSize} accent="teal" />
        <KPITile label="At-Risk Students Flagged" value={kpis.atRiskFlagged} accent="danger" />
        <KPITile label="Sections in Draft" value={(sections || []).length} accent="ai" />
        <KPITile label="Conflicts Open" value={openConflicts} accent={openConflicts ? 'danger' : 'success'} />
      </div>

      <div className="analysis-charts">
        <TrendChart
          title="Course sections by department"
          type="bar"
          data={enrollmentByDept}
          xKey="dept"
          yKey="sections"
          height={240}
          colorByPoint
          colors={[
            CHART_COLORS.navy,
            CHART_COLORS.teal,
            CHART_COLORS.success,
            CHART_COLORS.warning,
            CHART_COLORS.ai,
            CHART_COLORS.danger,
          ]}
        />
        <TrendChart
          title="At-risk indicator trend"
          type="line"
          data={atRiskTrend}
          xKey="month"
          yKey="count"
          height={240}
          colors={[CHART_COLORS.danger]}
        />
        <TrendChart
          title="Period load (sections & seats)"
          type="bar"
          data={periodLoad}
          xKey="period"
          yKeys={['sections', 'seats']}
          height={240}
          colors={[CHART_COLORS.navy, CHART_COLORS.teal]}
        />
        <TrendChart
          title="Room utilization by building (%)"
          type="bar"
          data={roomUtilization}
          xKey="building"
          yKey="utilized"
          height={240}
          colorByPoint
          colors={[
            CHART_COLORS.teal,
            CHART_COLORS.navyMid,
            CHART_COLORS.warning,
            CHART_COLORS.success,
            CHART_COLORS.ai,
            CHART_COLORS.navy,
          ]}
        />
        <TrendChart
          title="Class size distribution"
          type="bar"
          data={capacityBands}
          xKey="band"
          yKey="count"
          height={240}
          colorByPoint
          colors={[
            CHART_COLORS.success,
            CHART_COLORS.teal,
            CHART_COLORS.navy,
            CHART_COLORS.warning,
            CHART_COLORS.danger,
          ]}
        />
        <TrendChart
          title="Attendance rate by grade (%)"
          type="line"
          data={attendanceByGrade}
          xKey="grade"
          yKey="rate"
          height={240}
          colors={[CHART_COLORS.success]}
        />
        <div className="analysis-chart-wide">
          <TrendChart
            title="Teacher load (sections in draft grid)"
            type="bar"
            data={teacherLoad}
            xKey="teacher"
            yKey="sections"
            height={260}
            colorByPoint
            colors={[
              CHART_COLORS.navy,
              CHART_COLORS.teal,
              CHART_COLORS.ai,
              CHART_COLORS.warning,
              CHART_COLORS.success,
              CHART_COLORS.navyMid,
              CHART_COLORS.danger,
              CHART_COLORS.slate,
            ]}
          />
        </div>
      </div>
    </div>
  );
}
