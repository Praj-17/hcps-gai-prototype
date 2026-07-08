export default function KPITile({ label, value, hint, accent = 'navy' }) {
  return (
    <div className={`card kpi-tile kpi-accent-${accent}`}>
      <p className="kpi-label">{label}</p>
      <p className="kpi-value">{value}</p>
      {hint && <p className="kpi-hint">{hint}</p>}
    </div>
  );
}
