import { useState } from 'react';
import { Download } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export default function ExportButton({ rows = [], filename = 'report.csv' }) {
  const { showToast } = useAppState();
  const [open, setOpen] = useState(false);

  const exportCsv = () => {
    if (!rows.length) {
      showToast('Report exported (demo — no file generated).');
      setOpen(false);
      return;
    }
    const keys = Object.keys(rows[0]).filter((k) => k !== 'id');
    const header = keys.join(',');
    const body = rows
      .map((r) => keys.map((k) => `"${String(r[k] ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([`${header}\n${body}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showToast('CSV downloaded (demo data).');
    setOpen(false);
  };

  return (
    <div style={{ position: 'relative' }}>
      <button type="button" className="btn btn-secondary" onClick={() => setOpen((v) => !v)}>
        <Download size={16} /> Export
      </button>
      {open && (
        <div
          className="card"
          style={{
            position: 'absolute',
            right: 0,
            top: '110%',
            zIndex: 20,
            minWidth: 160,
            padding: '0.5rem',
          }}
        >
          <button type="button" className="btn btn-ghost" style={{ width: '100%' }} onClick={exportCsv}>
            CSV
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ width: '100%' }}
            onClick={() => {
              showToast('Report exported (demo — no file generated).');
              setOpen(false);
            }}
          >
            PDF
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ width: '100%' }}
            onClick={() => {
              showToast('Report exported (demo — no file generated).');
              setOpen(false);
            }}
          >
            Excel
          </button>
        </div>
      )}
    </div>
  );
}
