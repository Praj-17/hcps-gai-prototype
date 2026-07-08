export default function KPITile({ label, value, hint }) {
  return (
    <div className="card kpi-tile">
      <p className="kpi-label">{label}</p>
      <p className="kpi-value">{value}</p>
      {hint && <p className="kpi-hint">{hint}</p>}
    </div>
  );
}
