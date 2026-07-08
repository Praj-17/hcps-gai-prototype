import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export const SCHEDULE_HEADERS = ['id', 'course', 'teacher', 'period', 'room', 'enrolled', 'conflict', 'conflictReason'];

const SAMPLE_ROWS = [
  ['sec01', 'Algebra I', 'Ms. Carter', '1', 'B102', '28', 'false', ''],
  ['sec02', 'Algebra I', 'Ms. Carter', '1', 'B104', '26', 'true', 'Teacher double-booked Period 1'],
  ['sec03', 'Geometry', 'Mr. Nguyen', '2', 'B110', '30', 'false', ''],
  ['sec12', 'Spanish II', 'Sra. Ortega', '6', 'E03', '24', 'true', 'Teacher double-booked Period 6'],
];

function parseBool(value) {
  if (typeof value === 'boolean') return value;
  const v = String(value ?? '').trim().toLowerCase();
  return v === 'true' || v === '1' || v === 'yes';
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function toRow(section) {
  return {
    id: section.id || '',
    course: section.course || '',
    teacher: section.teacher || '',
    period: Number(section.period) || '',
    room: section.room || '',
    enrolled: Number(section.enrolled) || 0,
    conflict: Boolean(section.conflict),
    conflictReason: section.conflictReason || '',
  };
}

export function sectionsFromSheetRows(rows) {
  return rows
    .map((row, index) => {
      const course = String(row.course ?? row.Course ?? '').trim();
      if (!course) return null;
      const conflict = parseBool(row.conflict ?? row.Conflict);
      return {
        id: String(row.id ?? row.Id ?? `import-${index + 1}`),
        course,
        teacher: String(row.teacher ?? row.Teacher ?? '').trim(),
        period: Number(row.period ?? row.Period) || 1,
        room: String(row.room ?? row.Room ?? '').trim(),
        enrolled: Number(row.enrolled ?? row.Enrolled) || 0,
        conflict,
        conflictReason: conflict
          ? String(row.conflictReason ?? row.ConflictReason ?? 'Imported conflict').trim()
          : undefined,
        resolved: false,
      };
    })
    .filter(Boolean);
}

export function downloadSampleCsv() {
  const sheet = XLSX.utils.aoa_to_sheet([SCHEDULE_HEADERS, ...SAMPLE_ROWS]);
  const csv = XLSX.utils.sheet_to_csv(sheet);
  downloadBlob(new Blob([csv], { type: 'text/csv;charset=utf-8' }), 'hcps-schedule-sample.csv');
}

export function exportScheduleXlsx(sections, filename = 'hcps-master-schedule.xlsx') {
  const rows = sections.map(toRow);
  const sheet = XLSX.utils.json_to_sheet(rows, { header: SCHEDULE_HEADERS });
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, sheet, 'Schedule');
  XLSX.writeFile(book, filename);
}

export function exportSchedulePdf(sections, meta = {}) {
  const doc = new jsPDF({ orientation: 'landscape' });
  doc.setFontSize(14);
  doc.text('Master Schedule', 14, 16);
  doc.setFontSize(10);
  doc.text(
    `${meta.school || 'School'} · ${sections.length} sections · generated ${new Date().toLocaleDateString()}`,
    14,
    24
  );

  autoTable(doc, {
    startY: 30,
    head: [['Course', 'Teacher', 'Period', 'Room', 'Enrolled', 'Status']],
    body: sections.map((s) => [
      s.course,
      s.teacher,
      String(s.period),
      s.room,
      String(s.enrolled),
      s.conflict ? `Conflict — ${s.conflictReason || ''}` : s.resolved ? 'Resolved' : 'OK',
    ]),
    styles: { fontSize: 8 },
    headStyles: { fillColor: [0, 51, 102] },
  });

  doc.save('hcps-master-schedule.pdf');
}

export async function importScheduleFile(file) {
  const data = await file.arrayBuffer();
  const book = XLSX.read(data, { type: 'array' });
  const sheetName = book.SheetNames[0];
  if (!sheetName) throw new Error('No worksheet found in file.');
  const rows = XLSX.utils.sheet_to_json(book.Sheets[sheetName], { defval: '' });
  const sections = sectionsFromSheetRows(rows);
  if (!sections.length) throw new Error('No valid schedule rows found. Check the CSV headers.');
  return sections;
}
