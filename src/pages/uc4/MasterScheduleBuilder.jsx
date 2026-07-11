import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Download, FileSpreadsheet, FileText, Pencil, Upload } from 'lucide-react';
import UseCaseBadge from '../../components/global/UseCaseBadge';
import ConnectedSourcesStrip from '../../components/global/ConnectedSourcesStrip';
import scheduleData from '../../data/mock/schedule.json';
import { useAppState } from '../../context/AppStateContext';
import {
  downloadSampleCsv,
  exportSchedulePdf,
  exportScheduleXlsx,
  importScheduleFile,
} from '../../utils/scheduleIo';
import './MasterSchedule.css';

const EMPTY_EDIT = {
  id: '',
  course: '',
  teacher: '',
  period: 1,
  room: '',
  enrolled: 0,
  conflict: false,
  conflictReason: '',
};

export default function MasterScheduleBuilder() {
  const { showToast } = useAppState();
  const fileRef = useRef(null);
  const [generated, setGenerated] = useState(false);
  const [sections, setSections] = useState([]);
  const [dragId, setDragId] = useState(null);
  const [courseFilter, setCourseFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(EMPTY_EDIT);

  const courses = useMemo(
    () => [...new Set(sections.map((s) => s.course))].sort((a, b) => a.localeCompare(b)),
    [sections]
  );

  const visible = useMemo(() => {
    if (courseFilter === 'all') return sections;
    return sections.filter((s) => s.course === courseFilter);
  }, [sections, courseFilter]);

  const generate = () => {
    setSections(scheduleData.sections.map((s) => ({ ...s })));
    setGenerated(true);
    setCourseFilter('all');
    setEditingId(null);
    showToast('Draft schedule generated.');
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

  const startEdit = (section) => {
    setEditingId(section.id);
    setDraft({
      id: section.id,
      course: section.course,
      teacher: section.teacher,
      period: section.period,
      room: section.room,
      enrolled: section.enrolled,
      conflict: Boolean(section.conflict),
      conflictReason: section.conflictReason || '',
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraft(EMPTY_EDIT);
  };

  const saveEdit = () => {
    if (!draft.course.trim() || !draft.teacher.trim() || !draft.room.trim()) {
      showToast('Course, teacher, and room are required.');
      return;
    }
    setSections((prev) =>
      prev.map((s) => {
        if (s.id !== editingId) return s;
        const conflict = Boolean(draft.conflict);
        return {
          ...s,
          course: draft.course.trim(),
          teacher: draft.teacher.trim(),
          period: Number(draft.period) || 1,
          room: draft.room.trim(),
          enrolled: Number(draft.enrolled) || 0,
          conflict,
          conflictReason: conflict ? draft.conflictReason.trim() || 'Manual conflict flag' : undefined,
          resolved: !conflict && s.resolved,
        };
      })
    );
    setEditingId(null);
    setDraft(EMPTY_EDIT);
    showToast('Section updated.');
  };

  const handleImport = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const imported = await importScheduleFile(file);
      setSections(imported);
      setGenerated(true);
      setCourseFilter('all');
      setEditingId(null);
      showToast(`Imported ${imported.length} sections from ${file.name}.`);
    } catch (err) {
      showToast(err.message || 'Import failed.');
    }
  };

  const handleExportXlsx = () => {
    if (!sections.length) {
      showToast('Generate or import a schedule first.');
      return;
    }
    exportScheduleXlsx(sections);
    showToast('Schedule exported as XLSX.');
  };

  const handleExportPdf = () => {
    if (!sections.length) {
      showToast('Generate or import a schedule first.');
      return;
    }
    exportSchedulePdf(sections, scheduleData.meta);
    showToast('Schedule exported as PDF.');
  };

  const handleSampleCsv = () => {
    downloadSampleCsv();
    showToast('Sample CSV downloaded.');
  };

  return (
    <div>
      <UseCaseBadge number={4} />
      <ConnectedSourcesStrip />
      <div className="sched-header">
        <div>
          <h1 className="page-title">Master Schedule Builder</h1>
          <p className="page-subtitle">
            {scheduleData.meta.school} · ~{scheduleData.meta.students.toLocaleString()} students
          </p>
        </div>
        <div className="sched-actions">
          <Link to="/hub" className="back-btn">← All features</Link>
          <button type="button" className="btn btn-primary" onClick={generate}>
            Auto-Generate Draft Schedule
          </button>
          <Link to="/schedule/analysis" className="btn btn-secondary">Data Analysis →</Link>
        </div>
      </div>

      <div className="sched-toolbar card">
        <div className="sched-toolbar-group">
          <button type="button" className="btn btn-secondary" onClick={handleSampleCsv}>
            <Download size={16} aria-hidden="true" /> Download sample CSV
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => fileRef.current?.click()}>
            <Upload size={16} aria-hidden="true" /> Import from existing schedule
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            className="sr-only"
            onChange={handleImport}
            aria-label="Import schedule file"
          />
        </div>
        <div className="sched-toolbar-group">
          <button type="button" className="btn btn-secondary" onClick={handleExportXlsx} disabled={!sections.length}>
            <FileSpreadsheet size={16} aria-hidden="true" /> Export as XLSX
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleExportPdf} disabled={!sections.length}>
            <FileText size={16} aria-hidden="true" /> Export as PDF
          </button>
        </div>
      </div>

      {!generated && (
        <div className="card">
          <p>
            Click <strong>Auto-Generate Draft Schedule</strong> to load a draft with conflicts, or
            {' '}
            <strong>Download sample CSV</strong>, populate it, then
            {' '}
            <strong>Import from existing schedule</strong>.
          </p>
        </div>
      )}

      {generated && (
        <>
          <p className={`conflict-banner ${conflicts === 0 ? 'resolved' : ''}`}>
            {conflicts > 0 ? (
              <>
                <AlertTriangle size={16} aria-hidden="true" /> {conflicts} conflict{conflicts === 1 ? '' : 's'} flagged — drag a red row onto an open slot to resolve, or edit a section below.
              </>
            ) : (
              <>
                <CheckCircle2 size={16} aria-hidden="true" /> All conflicts resolved.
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

          <div className="sched-filter" role="group" aria-label="Filter by class">
            <span className="sched-filter-label">Filter by class</span>
            <div className="chip-wrap">
              <button
                type="button"
                className={`chip ${courseFilter === 'all' ? 'active' : ''}`}
                onClick={() => setCourseFilter('all')}
              >
                All classes
              </button>
              {courses.map((course) => (
                <button
                  key={course}
                  type="button"
                  className={`chip ${courseFilter === course ? 'active' : ''}`}
                  onClick={() => setCourseFilter(course)}
                >
                  {course}
                </button>
              ))}
            </div>
          </div>

          {editingId && (
            <section className="card sched-edit-panel" aria-labelledby="sched-edit-heading">
              <h2 id="sched-edit-heading">Update section</h2>
              <div className="sched-edit-grid">
                <label>
                  Course
                  <input
                    value={draft.course}
                    onChange={(e) => setDraft((d) => ({ ...d, course: e.target.value }))}
                  />
                </label>
                <label>
                  Teacher
                  <input
                    value={draft.teacher}
                    onChange={(e) => setDraft((d) => ({ ...d, teacher: e.target.value }))}
                  />
                </label>
                <label>
                  Period
                  <input
                    type="number"
                    min={1}
                    max={8}
                    value={draft.period}
                    onChange={(e) => setDraft((d) => ({ ...d, period: e.target.value }))}
                  />
                </label>
                <label>
                  Room
                  <input
                    value={draft.room}
                    onChange={(e) => setDraft((d) => ({ ...d, room: e.target.value }))}
                  />
                </label>
                <label>
                  Enrolled
                  <input
                    type="number"
                    min={0}
                    value={draft.enrolled}
                    onChange={(e) => setDraft((d) => ({ ...d, enrolled: e.target.value }))}
                  />
                </label>
                <label className="sched-check">
                  <input
                    type="checkbox"
                    checked={draft.conflict}
                    onChange={(e) => setDraft((d) => ({ ...d, conflict: e.target.checked }))}
                  />
                  Flag as conflict
                </label>
                {draft.conflict && (
                  <label className="sched-edit-wide">
                    Conflict reason
                    <input
                      value={draft.conflictReason}
                      onChange={(e) => setDraft((d) => ({ ...d, conflictReason: e.target.value }))}
                    />
                  </label>
                )}
              </div>
              <div className="sched-edit-actions">
                <button type="button" className="btn btn-primary" onClick={saveEdit}>Save changes</button>
                <button type="button" className="btn btn-secondary" onClick={cancelEdit}>Cancel</button>
              </div>
            </section>
          )}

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
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((s) => (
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
                    <td>
                      <button
                        type="button"
                        className="btn btn-ghost sched-edit-btn"
                        onClick={() => startEdit(s)}
                        aria-label={`Edit ${s.course}`}
                      >
                        <Pencil size={14} aria-hidden="true" /> Edit
                      </button>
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
