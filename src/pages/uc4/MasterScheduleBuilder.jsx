import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import scheduleData from '../../data/mock/schedule.json';
import './MasterSchedule.css';

export default function MasterScheduleBuilder() {
  const [generated, setGenerated] = useState(false);
  const [sections, setSections] = useState([]);
  const [dragId, setDragId] = useState(null);

  const generate = () => {
    setSections(scheduleData.sections.map((s) => ({ ...s })));
    setGenerated(true);
  };

  const resolveConflict = (sectionId, slot) => {
    setSections((prev) =>
      prev.map((s) => {
        if (s.id !== sectionId) return s;
        return {
          ...s,
          conflict: false,
          conflictReason: undefined,
          period: slot.period,
          room: slot.room,
          resolved: true,
        };
      })
    );
  };

  const onDropSlot = (slot, sectionId) => {
    const id = sectionId || dragId;
    if (!id) return;
    resolveConflict(id, slot);
    setDragId(null);
  };

  const conflicts = sections.filter((s) => s.conflict).length;

  return (
    <div>
      <div className="sched-header">
        <div>
          <h1 className="page-title">Master Schedule Builder</h1>
          <p className="page-subtitle">
            {scheduleData.meta.school} · ~{scheduleData.meta.students.toLocaleString()} students (demo profile)
          </p>
        </div>
        <div className="sched-actions">
          <button type="button" className="btn btn-primary" onClick={generate}>
            Auto-Generate Draft Schedule
          </button>
          <Link to="/schedule/analysis" className="btn btn-secondary">Data Analysis →</Link>
        </div>
      </div>

      {!generated && (
        <div className="card">
          <p>Click <strong>Auto-Generate Draft Schedule</strong> to load a draft with pre-authored conflicts for the demo.</p>
        </div>
      )}

      {generated && (
        <>
          <p className="conflict-banner">
            {conflicts > 0 ? (
              <>
                <AlertTriangle size={16} aria-hidden="true" /> {conflicts} conflict{conflicts === 1 ? '' : 's'} flagged — drag a red row onto an open slot to resolve.
              </>
            ) : (
              <>
                <CheckCircle2 size={16} aria-hidden="true" /> All conflicts resolved (demo).
              </>
            )}
          </p>

          <div className="slot-row" role="list" aria-label="Open slots for conflict resolution">
            {scheduleData.emptySlots.map((slot) => (
              <div
                key={slot.label}
                className="drop-slot"
                role="listitem"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const fromTransfer = e.dataTransfer?.getData('text/plain');
                  onDropSlot(slot, fromTransfer);
                }}
              >
                Drop here: {slot.label}
              </div>
            ))}
          </div>

          <div className="card" style={{ overflowX: 'auto', padding: 0 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Teacher</th>
                  <th>Period</th>
                  <th>Room</th>
                  <th>Enrolled</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {sections.map((s) => (
                  <tr
                    key={s.id}
                    data-section-id={s.id}
                    className={s.conflict ? 'conflict' : s.resolved ? 'resolved' : undefined}
                    draggable={!!s.conflict}
                    onDragStart={(e) => {
                      if (!s.conflict) return;
                      e.dataTransfer.setData('text/plain', s.id);
                      e.dataTransfer.effectAllowed = 'move';
                      setDragId(s.id);
                    }}
                    onDragEnd={() => setDragId(null)}
                  >
                    <td>{s.course}</td>
                    <td>{s.teacher}</td>
                    <td>{s.period}</td>
                    <td>{s.room}</td>
                    <td>{s.enrolled}</td>
                    <td>
                      {s.conflict ? (
                        <span className="badge badge-red">
                          <AlertTriangle size={12} aria-hidden="true" /> Conflict — {s.conflictReason}
                        </span>
                      ) : s.resolved ? (
                        <span className="badge badge-green">Resolved</span>
                      ) : (
                        <span className="badge badge-green">OK</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
