import './ConnectedSourcesStrip.css';

const SOURCES = [
  { name: 'PowerSchool 25.3.x', type: 'SIS' },
  { name: 'Schoology', type: 'LMS' },
  { name: 'Performance Matters', type: 'Assessment' },
  { name: 'EntraID', type: 'Identity' },
  { name: 'Clever', type: 'Rostering' },
];

export default function ConnectedSourcesStrip({ showWritebackNote = true }) {
  return (
    <div className="connected-sources">
      <span className="connected-sources-label">Connected sources</span>
      <div className="connected-sources-list">
        {SOURCES.map((s) => (
          <span key={s.name} className="connected-source-chip" title={s.type}>
            {s.name}
          </span>
        ))}
      </div>
      {showWritebackNote && (
        <p className="connected-sources-note">
          Consumption-only integration — data flows one direction out of PowerSchool; no write-back.
        </p>
      )}
    </div>
  );
}
