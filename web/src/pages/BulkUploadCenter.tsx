import { useEffect, useMemo, useState, type ChangeEvent, type CSSProperties } from 'react';
import * as XLSX from 'xlsx';
import { useAuthContext } from '../auth/AuthProvider';
import {
  addHoliday,
  createTimetableEntry,
  deleteTimetableEntry,
  getBranchStaff,
  getBranchTimetable,
  getPrincipalSetup,
  type ClassRecord,
  type ClassSubjectRecord,
  type AcademicYearRecord,
  type HolidayRecord,
  type StaffRecord,
  type TeacherSubjectRecord,
  type TimetableRecord,
} from '../services/dataconnect';
import { notifySetupChanged } from '../hooks/useSetupRefresh';

const DAYS: Record<string, number> = {
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
  sunday: 7,
};

type SaveMode = 'merge' | 'replace';

type ImportError = {
  row: number;
  message: string;
};

type TimetableImportRow = {
  row: number;
  classId: string;
  classLabel: string;
  dayOfWeek: number;
  day: string;
  periodNumber: number;
  classSubjectId: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
  topic?: string;
  existingEntryId?: string;
};

type HolidayImportRow = {
  row: number;
  title: string;
  date: string;
  description?: string;
};

const cardStyle: CSSProperties = {
  background: 'rgba(30, 41, 59, 0.72)',
  borderRadius: 18,
  padding: 20,
  border: '1px solid rgba(99, 102, 241, 0.16)',
};

const buttonStyle: CSSProperties = {
  padding: '10px 16px',
  borderRadius: 12,
  border: 'none',
  background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
  color: '#fff',
  fontWeight: 800,
  cursor: 'pointer',
};

const secondaryButtonStyle: CSSProperties = {
  ...buttonStyle,
  border: '1px solid rgba(148,163,184,0.25)',
  background: 'rgba(15,23,42,0.65)',
  color: '#cbd5e1',
};

function normalize(value: unknown) {
  return String(value ?? '').trim();
}

function normalizeKey(value: unknown) {
  return normalize(value).toLowerCase();
}

function gradeValue(row: Record<string, unknown>) {
  return normalize(row.Grade || row.Class);
}

function gradeHeaderConflict(row: Record<string, unknown>) {
  const grade = normalize(row.Grade);
  const legacyClass = normalize(row.Class);
  return grade && legacyClass && grade !== legacyClass;
}

function isSyncedClassSubject(subject: ClassSubjectRecord) {
  return !subject.id.startsWith('local-');
}

function currentAcademicYearId(years: AcademicYearRecord[]) {
  return years.find((year) => year.isActive)?.id ?? years[0]?.id ?? '';
}

function dedupeClassesForYear(classes: ClassRecord[], academicYearId: string) {
  const seen = new Set<string>();
  return classes
    .filter((schoolClass) => !academicYearId || schoolClass.academicYearId === academicYearId)
    .slice()
    .sort((a, b) => a.grade - b.grade || a.section.localeCompare(b.section) || a.id.localeCompare(b.id))
    .filter((schoolClass) => {
      const key = `${schoolClass.grade}-${schoolClass.section.toUpperCase()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function parseDateCell(value: unknown) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10);
  if (typeof value === 'number') {
    const parsed = XLSX.SSF.parse_date_code(value);
    if (!parsed) return '';
    return `${parsed.y}-${String(parsed.m).padStart(2, '0')}-${String(parsed.d).padStart(2, '0')}`;
  }
  const text = normalize(value);
  if (/^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(new Date(`${text}T00:00:00`).getTime())) return text;
  return '';
}

async function readRows(file: File, expectedSheet: 'Timetable' | 'Holidays') {
  const extension = file.name.split('.').pop()?.toLowerCase();
  const workbook = extension === 'csv'
    ? XLSX.read(await file.text(), { type: 'string', raw: false })
    : XLSX.read(new Uint8Array(await file.arrayBuffer()), { type: 'array', cellDates: true });
  const sheetName = extension === 'csv' ? workbook.SheetNames[0] : expectedSheet;
  const worksheet = workbook.Sheets[sheetName];
  if (!worksheet) throw new Error(`Missing required sheet "${expectedSheet}".`);
  return XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet, { defval: '', raw: false });
}

function downloadTemplate(sheetName: 'Timetable' | 'Holidays') {
  const rows = sheetName === 'Timetable'
    ? [
        { Grade: '9', Section: 'A', Day: 'Monday', Period: '1', Subject: 'Mathematics', Teacher: 'Veena', 'Topic (Optional)': 'Geometry' },
        { Grade: '9', Section: 'A', Day: 'Monday', Period: '2', Subject: 'Mathematics', Teacher: 'Aruna', 'Topic (Optional)': 'Arithmetic' },
      ]
    : [
        { Title: 'Independence Day', Date: '2026-08-15', Description: 'National Holiday' },
        { Title: 'Diwali', Date: '2026-11-12', Description: 'Festival' },
      ];
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(rows), sheetName);
  XLSX.writeFile(workbook, `${sheetName.toLowerCase()}-template.xlsx`);
}

async function runInBatches<T>(items: T[], handler: (item: T) => Promise<unknown>, batchSize = 25) {
  for (let index = 0; index < items.length; index += batchSize) {
    await Promise.all(items.slice(index, index + batchSize).map(handler));
  }
}

export default function BulkUploadCenter() {
  const { user } = useAuthContext();
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [classSubjects, setClassSubjects] = useState<ClassSubjectRecord[]>([]);
  const [teacherSubjects, setTeacherSubjects] = useState<TeacherSubjectRecord[]>([]);
  const [staff, setStaff] = useState<StaffRecord[]>([]);
  const [timetable, setTimetable] = useState<TimetableRecord[]>([]);
  const [holidays, setHolidays] = useState<HolidayRecord[]>([]);
  const [saveMode, setSaveMode] = useState<SaveMode>('merge');
  const [timetablePreview, setTimetablePreview] = useState<TimetableImportRow[]>([]);
  const [holidayPreview, setHolidayPreview] = useState<HolidayImportRow[]>([]);
  const [timetableErrors, setTimetableErrors] = useState<ImportError[]>([]);
  const [holidayErrors, setHolidayErrors] = useState<ImportError[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const canUpload = user?.role === 'principal' || user?.role === 'accountant' || user?.role === 'administrator';

  const loadData = async () => {
    if (!user?.branchId) return;
    const [setupData, staffData, timetableData] = await Promise.all([
      getPrincipalSetup(user.branchId),
      getBranchStaff(user.branchId),
      getBranchTimetable(user.branchId),
    ]);
    const activeAcademicYearId = currentAcademicYearId(setupData.academicYears);
    setClasses(dedupeClassesForYear(setupData.classes, activeAcademicYearId));
    setClassSubjects(setupData.classSubjects.filter(isSyncedClassSubject));
    setTeacherSubjects(setupData.teacherSubjects);
    setStaff(staffData.staff);
    setTimetable(timetableData.timetable);
    setHolidays(setupData.holidays);
  };

  useEffect(() => {
    loadData().catch((error) => {
      console.error(error);
      setMessage('Could not load setup data for bulk upload.');
    });
  }, [user?.branchId]);

  const teachers = useMemo(
    () => staff.filter((member) => member.user.role === 'teacher' || member.user.role === 'principal'),
    [staff]
  );

  const dependencyMessage = useMemo(() => {
    if (!user?.branchId) return 'Branch is required before uploads.';
    if (classes.length === 0) return 'Create Classes & Sections before timetable upload.';
    if (classSubjects.length === 0) return 'Configure class subjects before timetable upload.';
    if (teachers.length === 0) return 'Create teachers before timetable upload.';
    if (teacherSubjects.length === 0) return 'Assign teachers to subjects before timetable upload.';
    return '';
  }, [user?.branchId, classes.length, classSubjects.length, teachers.length, teacherSubjects.length]);

  const validateTimetableRows = (rows: Record<string, unknown>[]) => {
    const errors: ImportError[] = [];
    const valid: TimetableImportRow[] = [];
    const seenPeriods = new Set<string>();

    rows.forEach((row, index) => {
      const rowNumber = index + 2;
      const grade = Number(gradeValue(row));
      const section = normalize(row.Section).toUpperCase();
      const dayText = normalize(row.Day);
      const dayOfWeek = DAYS[dayText.toLowerCase()];
      const periodNumber = Number(normalize(row.Period));
      const subjectName = normalize(row.Subject);
      const teacherText = normalize(row.Teacher);
      const topic = normalize(row['Topic (Optional)']);
      const rowErrors: string[] = [];

      if (gradeHeaderConflict(row)) rowErrors.push('Grade and Class columns both exist but do not match. Use only Grade, or keep both values identical.');
      const schoolClass = classes.find((item) => item.grade === grade && item.section.toUpperCase() === section);
      if (!schoolClass) rowErrors.push(`Class ${grade}-${section} does not exist.`);
      if (!dayOfWeek) rowErrors.push(`Invalid day "${dayText}".`);
      if (!Number.isInteger(periodNumber) || periodNumber < 1 || periodNumber > 12) rowErrors.push('Period must be a number from 1 to 12.');

      const classSubject = schoolClass
        ? classSubjects.find((subject) => subject.classId === schoolClass.id && normalizeKey(subject.subjectName) === normalizeKey(subjectName))
        : null;
      if (!classSubject) rowErrors.push(`Subject "${subjectName}" is not configured for class ${grade}-${section}.`);

      const teacherMatches = teachers.filter((member) =>
        normalizeKey(member.user.name) === normalizeKey(teacherText) ||
        normalizeKey(member.user.email) === normalizeKey(teacherText) ||
        normalizeKey(member.user.phone) === normalizeKey(teacherText)
      );
      if (teacherMatches.length === 0) rowErrors.push(`Teacher "${teacherText}" does not exist. Use teacher name, email, or phone.`);
      if (teacherMatches.length > 1) rowErrors.push(`Multiple teachers match "${teacherText}". Resolve by using exact email or phone in the Teacher column.`);

      const teacherId = teacherMatches[0]?.user.id;
      const allocated = Boolean(classSubject && teacherId && (
        classSubject.teacherId === teacherId ||
        teacherSubjects.some((assignment) =>
          assignment.teacherId === teacherId &&
          assignment.classId === schoolClass?.id &&
          assignment.classSubjectId === classSubject.id
        )
      ));
      if (classSubject && teacherId && !allocated) rowErrors.push(`${teacherMatches[0].user.name} is not allocated to ${subjectName} for class ${grade}-${section}.`);

      const duplicateKey = schoolClass && dayOfWeek && periodNumber ? `${schoolClass.id}:${dayOfWeek}:${periodNumber}` : '';
      if (duplicateKey && seenPeriods.has(duplicateKey)) rowErrors.push(`Duplicate period in upload for class ${grade}-${section}, ${dayText}, period ${periodNumber}.`);
      if (duplicateKey) seenPeriods.add(duplicateKey);

      const existingEntry = timetable.find((entry) =>
        entry.classId === schoolClass?.id &&
        entry.dayOfWeek === dayOfWeek &&
        entry.periodNumber === periodNumber
      );
      if (existingEntry && saveMode === 'merge') rowErrors.push(`Existing timetable period already found. Use Replace mode or change the period.`);

      if (rowErrors.length > 0 || !schoolClass || !classSubject || !teacherId) {
        errors.push({ row: rowNumber, message: rowErrors.join(' ') || 'Invalid timetable row.' });
        return;
      }

      valid.push({
        row: rowNumber,
        classId: schoolClass.id,
        classLabel: `${schoolClass.grade}-${schoolClass.section}`,
        dayOfWeek,
        day: dayText,
        periodNumber,
        classSubjectId: classSubject.id,
        subjectName: classSubject.subjectName,
        teacherId,
        teacherName: teacherMatches[0].user.name,
        topic: topic || undefined,
        existingEntryId: existingEntry?.id,
      });
    });

    setTimetablePreview(valid);
    setTimetableErrors(errors);
  };

  const validateHolidayRows = (rows: Record<string, unknown>[]) => {
    const errors: ImportError[] = [];
    const valid: HolidayImportRow[] = [];
    const seenDates = new Set<string>();
    const existingDates = new Set(holidays.map((holiday) => holiday.date));

    rows.forEach((row, index) => {
      const rowNumber = index + 2;
      const title = normalize(row.Title);
      const date = parseDateCell(row.Date);
      const description = normalize(row.Description);
      const rowErrors: string[] = [];

      if (!title) rowErrors.push('Title is required.');
      if (!date) rowErrors.push('Date must be valid and use YYYY-MM-DD.');
      if (date && seenDates.has(date)) rowErrors.push(`Duplicate date ${date} in upload.`);
      if (date && existingDates.has(date)) rowErrors.push(`Holiday already exists on ${date}.`);
      if (date) seenDates.add(date);

      if (rowErrors.length > 0) {
        errors.push({ row: rowNumber, message: rowErrors.join(' ') });
        return;
      }
      valid.push({ row: rowNumber, title, date, description: description || undefined });
    });

    setHolidayPreview(valid);
    setHolidayErrors(errors);
  };

  const handleTimetableFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setMessage('');
    try {
      validateTimetableRows(await readRows(file, 'Timetable'));
    } catch (error) {
      setTimetablePreview([]);
      setTimetableErrors([{ row: 0, message: error instanceof Error ? error.message : 'Could not parse timetable file.' }]);
    }
  };

  const handleHolidayFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setMessage('');
    try {
      validateHolidayRows(await readRows(file, 'Holidays'));
    } catch (error) {
      setHolidayPreview([]);
      setHolidayErrors([{ row: 0, message: error instanceof Error ? error.message : 'Could not parse holiday file.' }]);
    }
  };

  const saveTimetable = async () => {
    if (timetablePreview.length === 0) return;
    setSaving(true);
    try {
      if (saveMode === 'replace') {
        await runInBatches(
          timetablePreview.filter((entry) => entry.existingEntryId),
          (entry) => deleteTimetableEntry(entry.existingEntryId as string)
        );
      }
      await runInBatches(timetablePreview, (entry) =>
        createTimetableEntry({
          classId: entry.classId,
          dayOfWeek: entry.dayOfWeek,
          periodNumber: entry.periodNumber,
          classSubjectId: entry.classSubjectId,
          subject: entry.subjectName,
          teacherId: entry.teacherId,
          topic: entry.topic,
        })
      );
      setMessage(`Saved ${timetablePreview.length} timetable rows.`);
      setTimetablePreview([]);
      await loadData();
      notifySetupChanged();
    } finally {
      setSaving(false);
    }
  };

  const saveHolidays = async () => {
    if (!user?.branchId || holidayPreview.length === 0) return;
    setSaving(true);
    try {
      await runInBatches(holidayPreview, (holiday) =>
        addHoliday(user.branchId as string, holiday.title, holiday.date, holiday.description)
      );
      setMessage(`Saved ${holidayPreview.length} holidays.`);
      setHolidayPreview([]);
      await loadData();
      notifySetupChanged();
    } finally {
      setSaving(false);
    }
  };

  if (!canUpload) {
    return <div style={cardStyle}><p style={{ color: '#fecaca', margin: 0 }}>Only Principal and Accountant roles can upload timetable and holiday files.</p></div>;
  }

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      {/* ════════════════ UPLOAD OVERLAY (FREEZE SCREEN) ════════════════ */}
      {saving && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(4px)',
          zIndex: 99999, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: 48, height: 48, border: '4px solid #E5E7EB',
            borderTopColor: '#1E3A8A', borderRadius: '50%',
            animation: 'spin 1s linear infinite', marginBottom: 16
          }} />
          <div style={{ color: '#1F2937', fontSize: 18, fontWeight: 700 }}>Processing Bulk Upload...</div>
          <div style={{ color: '#6B7280', fontSize: 14, marginTop: 4 }}>Please do not close this window or navigate away.</div>
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        </div>
      )}
      <div>
        <h1 style={{ margin: 0, color: '#1e293b', fontSize: 26, fontWeight: 800 }}>Bulk Upload Center</h1>
        <p style={{ color: '#475569', fontSize: 13, fontWeight: 600 }}>Fast Excel/CSV setup for timetable and holidays with preview and validation before save.</p>
      </div>

      {message && <div style={{ ...cardStyle, color: '#bfdbfe' }}>{message}</div>}

      <section style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ margin: 0, color: '#f8fafc', fontSize: 18 }}>Timetable Upload</h2>
            <p style={{ color: '#94a3b8', fontSize: 13 }}>Sheet: Timetable. Headers: Grade, Section, Day, Period, Subject, Teacher, Topic (Optional). Older files with Class are still accepted.</p>
          </div>
          <button type="button" onClick={() => downloadTemplate('Timetable')} style={secondaryButtonStyle}>Download Timetable Template</button>
        </div>
        {dependencyMessage && <p style={{ color: '#fde68a', fontSize: 13 }}>{dependencyMessage}</p>}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginTop: 12 }}>
          <input type="file" accept=".xlsx,.xls,.csv" onChange={handleTimetableFile} disabled={Boolean(dependencyMessage)} style={{ color: '#cbd5e1' }} />
          <select value={saveMode} onChange={(event) => setSaveMode(event.target.value as SaveMode)} style={selectStyle}>
            <option value="merge">Merge with existing data</option>
            <option value="replace">Replace matching periods</option>
          </select>
        </div>
        <PreviewTable
          errors={timetableErrors}
          rows={timetablePreview}
          headers={['Row', 'Grade', 'Day', 'Period', 'Subject', 'Teacher', 'Topic']}
          renderRow={(row) => [row.row, row.classLabel, row.day, row.periodNumber, row.subjectName, row.teacherName, row.topic ?? '-']}
        />
        <button disabled={saving || timetablePreview.length === 0} onClick={saveTimetable} style={buttonStyle}>Proceed to Save Timetable</button>
      </section>

      <section style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ margin: 0, color: '#f8fafc', fontSize: 18 }}>Holiday Upload</h2>
            <p style={{ color: '#94a3b8', fontSize: 13 }}>Sheet: Holidays. Headers: Title, Date, Description.</p>
          </div>
          <button type="button" onClick={() => downloadTemplate('Holidays')} style={secondaryButtonStyle}>Download Holiday Template</button>
        </div>
        <input type="file" accept=".xlsx,.xls,.csv" onChange={handleHolidayFile} style={{ marginTop: 12, color: '#cbd5e1' }} />
        <PreviewTable
          errors={holidayErrors}
          rows={holidayPreview}
          headers={['Row', 'Title', 'Date', 'Description']}
          renderRow={(row) => [row.row, row.title, row.date, row.description ?? '-']}
        />
        <button disabled={saving || holidayPreview.length === 0} onClick={saveHolidays} style={buttonStyle}>Proceed to Save Holidays</button>
      </section>
    </div>
  );
}

function PreviewTable<T>({
  errors,
  rows,
  headers,
  renderRow,
}: {
  errors: ImportError[];
  rows: T[];
  headers: string[];
  renderRow: (row: T) => Array<string | number>;
}) {
  return (
    <div style={{ margin: '16px 0', display: 'grid', gap: 12 }}>
      {errors.length > 0 && (
        <div style={{ border: '1px solid rgba(239,68,68,0.35)', borderRadius: 14, padding: 12, color: '#fecaca', maxHeight: 220, overflow: 'auto' }}>
          <p style={{ marginTop: 0, fontWeight: 800 }}>Fix these rows and re-upload</p>
          {errors.map((error, index) => <p key={`${error.row}-${index}`} style={{ margin: '6px 0', fontSize: 13 }}>Row {error.row}: {error.message}</p>)}
        </div>
      )}
      {rows.length > 0 && (
        <div style={{ overflowX: 'auto', border: '1px solid rgba(148,163,184,0.14)', borderRadius: 14 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 700 }}>
            <thead>
              <tr>
                {headers.map((header) => <th key={header} style={cellHeaderStyle}>{header}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 100).map((row, index) => (
                <tr key={index}>
                  {renderRow(row).map((value, cellIndex) => <td key={cellIndex} style={cellStyle}>{value}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function TimetableBulkUploadSection({ onSaved }: { onSaved?: () => void | Promise<void> }) {
  const { user } = useAuthContext();
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [classSubjects, setClassSubjects] = useState<ClassSubjectRecord[]>([]);
  const [teacherSubjects, setTeacherSubjects] = useState<TeacherSubjectRecord[]>([]);
  const [staff, setStaff] = useState<StaffRecord[]>([]);
  const [timetable, setTimetable] = useState<TimetableRecord[]>([]);
  const [saveMode, setSaveMode] = useState<SaveMode>('merge');
  const [preview, setPreview] = useState<TimetableImportRow[]>([]);
  const [errors, setErrors] = useState<ImportError[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const canUpload = user?.role === 'principal' || user?.role === 'accountant' || user?.role === 'administrator';

  const loadData = async () => {
    if (!user?.branchId) return;
    const [setupData, staffData, timetableData] = await Promise.all([
      getPrincipalSetup(user.branchId),
      getBranchStaff(user.branchId),
      getBranchTimetable(user.branchId),
    ]);
    const activeAcademicYearId = currentAcademicYearId(setupData.academicYears);
    setClasses(dedupeClassesForYear(setupData.classes, activeAcademicYearId));
    setClassSubjects(setupData.classSubjects.filter(isSyncedClassSubject));
    setTeacherSubjects(setupData.teacherSubjects);
    setStaff(staffData.staff);
    setTimetable(timetableData.timetable);
  };

  useEffect(() => {
    loadData().catch((error) => {
      console.error(error);
      setMessage('Could not load timetable setup data for upload.');
    });
  }, [user?.branchId]);

  const teachers = useMemo(
    () => staff.filter((member) => member.user.role === 'teacher' || member.user.role === 'principal'),
    [staff]
  );

  const dependencyMessage = useMemo(() => {
    if (!user?.branchId) return 'Branch is required before timetable upload.';
    if (classes.length === 0) return 'Create Classes & Sections before timetable upload.';
    if (classSubjects.length === 0) return 'Configure class subjects before timetable upload.';
    if (teachers.length === 0) return 'Create teachers before timetable upload.';
    if (teacherSubjects.length === 0) return 'Assign teachers to subjects before timetable upload.';
    return '';
  }, [user?.branchId, classes.length, classSubjects.length, teachers.length, teacherSubjects.length]);

  const validateRows = (rows: Record<string, unknown>[]) => {
    const nextErrors: ImportError[] = [];
    const valid: TimetableImportRow[] = [];
    const seenPeriods = new Set<string>();

    rows.forEach((row, index) => {
      const rowNumber = index + 2;
      const grade = Number(gradeValue(row));
      const section = normalize(row.Section).toUpperCase();
      const dayText = normalize(row.Day);
      const dayOfWeek = DAYS[dayText.toLowerCase()];
      const periodNumber = Number(normalize(row.Period));
      const subjectName = normalize(row.Subject);
      const teacherText = normalize(row.Teacher);
      const topic = normalize(row['Topic (Optional)']);
      const rowErrors: string[] = [];

      if (gradeHeaderConflict(row)) rowErrors.push('Grade and Class columns both exist but do not match. Use only Grade, or keep both values identical.');
      const schoolClass = classes.find((item) => item.grade === grade && item.section.toUpperCase() === section);
      if (!schoolClass) rowErrors.push(`Class ${grade}-${section} does not exist.`);
      if (!dayOfWeek) rowErrors.push(`Invalid day "${dayText}".`);
      if (!Number.isInteger(periodNumber) || periodNumber < 1 || periodNumber > 12) rowErrors.push('Period must be a number from 1 to 12.');

      const classSubject = schoolClass
        ? classSubjects.find((subject) => subject.classId === schoolClass.id && normalizeKey(subject.subjectName) === normalizeKey(subjectName))
        : null;
      if (!classSubject) rowErrors.push(`Subject "${subjectName}" is not configured for class ${grade}-${section}.`);

      const teacherMatches = teachers.filter((member) =>
        normalizeKey(member.user.name) === normalizeKey(teacherText) ||
        normalizeKey(member.user.email) === normalizeKey(teacherText) ||
        normalizeKey(member.user.phone) === normalizeKey(teacherText)
      );
      if (teacherMatches.length === 0) rowErrors.push(`Teacher "${teacherText}" does not exist. Use teacher name, email, or phone.`);
      if (teacherMatches.length > 1) rowErrors.push(`Multiple teachers match "${teacherText}". Use exact email or phone.`);

      const teacherId = teacherMatches[0]?.user.id;
      const allocated = Boolean(classSubject && teacherId && (
        classSubject.teacherId === teacherId ||
        teacherSubjects.some((assignment) =>
          assignment.teacherId === teacherId &&
          assignment.classId === schoolClass?.id &&
          assignment.classSubjectId === classSubject.id
        )
      ));
      if (classSubject && teacherId && !allocated) rowErrors.push(`${teacherMatches[0].user.name} is not allocated to ${subjectName} for class ${grade}-${section}.`);

      const duplicateKey = schoolClass && dayOfWeek && periodNumber ? `${schoolClass.id}:${dayOfWeek}:${periodNumber}` : '';
      if (duplicateKey && seenPeriods.has(duplicateKey)) rowErrors.push(`Duplicate period in upload for class ${grade}-${section}, ${dayText}, period ${periodNumber}.`);
      if (duplicateKey) seenPeriods.add(duplicateKey);

      const existingEntry = timetable.find((entry) =>
        entry.classId === schoolClass?.id &&
        entry.dayOfWeek === dayOfWeek &&
        entry.periodNumber === periodNumber
      );
      if (existingEntry && saveMode === 'merge') rowErrors.push('Existing timetable period already found. Use Replace mode or change the period.');

      if (rowErrors.length > 0 || !schoolClass || !classSubject || !teacherId) {
        nextErrors.push({ row: rowNumber, message: rowErrors.join(' ') || 'Invalid timetable row.' });
        return;
      }

      valid.push({
        row: rowNumber,
        classId: schoolClass.id,
        classLabel: `${schoolClass.grade}-${schoolClass.section}`,
        dayOfWeek,
        day: dayText,
        periodNumber,
        classSubjectId: classSubject.id,
        subjectName: classSubject.subjectName,
        teacherId,
        teacherName: teacherMatches[0].user.name,
        topic: topic || undefined,
        existingEntryId: existingEntry?.id,
      });
    });

    setPreview(valid);
    setErrors(nextErrors);
  };

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setMessage('');
    try {
      validateRows(await readRows(file, 'Timetable'));
    } catch (error) {
      setPreview([]);
      setErrors([{ row: 0, message: error instanceof Error ? error.message : 'Could not parse timetable file.' }]);
    }
  };

  const save = async () => {
    if (preview.length === 0) return;
    setSaving(true);
    try {
      if (saveMode === 'replace') {
        await runInBatches(
          preview.filter((entry) => entry.existingEntryId),
          (entry) => deleteTimetableEntry(entry.existingEntryId as string)
        );
      }
      await runInBatches(preview, (entry) =>
        createTimetableEntry({
          classId: entry.classId,
          dayOfWeek: entry.dayOfWeek,
          periodNumber: entry.periodNumber,
          classSubjectId: entry.classSubjectId,
          subject: entry.subjectName,
          teacherId: entry.teacherId,
          topic: entry.topic,
        })
      );
      setMessage(`Saved ${preview.length} timetable rows.`);
      setPreview([]);
      await loadData();
      notifySetupChanged();
      await onSaved?.();
    } finally {
      setSaving(false);
    }
  };

  if (!canUpload) return null;

  return (
    <section style={cardStyle}>
      {saving && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(4px)',
          zIndex: 99999, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: 48, height: 48, border: '4px solid #E5E7EB',
            borderTopColor: '#1E3A8A', borderRadius: '50%',
            animation: 'spin 1s linear infinite', marginBottom: 16
          }} />
          <div style={{ color: '#1F2937', fontSize: 18, fontWeight: 700 }}>Processing Bulk Upload...</div>
          <div style={{ color: '#6B7280', fontSize: 14, marginTop: 4 }}>Please do not close this window or navigate away.</div>
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ margin: 0, color: '#f8fafc', fontSize: 18 }}>Bulk Upload Timetable</h2>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>Upload `.xlsx` or `.csv` with headers: Grade, Section, Day, Period, Subject, Teacher, Topic (Optional). Older files with Class are still accepted.</p>
        </div>
        <button type="button" onClick={() => downloadTemplate('Timetable')} style={secondaryButtonStyle}>Download Timetable Template</button>
      </div>
      {message && <p style={{ color: '#bfdbfe', fontSize: 13 }}>{message}</p>}
      {dependencyMessage && <p style={{ color: '#fde68a', fontSize: 13 }}>{dependencyMessage}</p>}
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginTop: 12 }}>
        <input type="file" accept=".xlsx,.xls,.csv" onChange={handleFile} disabled={Boolean(dependencyMessage)} style={{ color: '#cbd5e1' }} />
        <select value={saveMode} onChange={(event) => setSaveMode(event.target.value as SaveMode)} style={selectStyle}>
          <option value="merge">Merge with existing data</option>
          <option value="replace">Replace matching periods</option>
        </select>
      </div>
      <PreviewTable
        errors={errors}
        rows={preview}
        headers={['Row', 'Grade', 'Day', 'Period', 'Subject', 'Teacher', 'Topic']}
        renderRow={(row) => [row.row, row.classLabel, row.day, row.periodNumber, row.subjectName, row.teacherName, row.topic ?? '-']}
      />
        <button disabled={saving || preview.length === 0} onClick={save} style={{
          padding: '10px 16px', borderRadius: 8, background: '#1E3A8A', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 600,
        }}>
          Proceed to Save Timetable
        </button>
    </section>
  );
}

export function HolidayBulkUploadSection({ onSaved }: { onSaved?: () => void | Promise<void> }) {
  const { user } = useAuthContext();
  const [holidays, setHolidays] = useState<HolidayRecord[]>([]);
  const [preview, setPreview] = useState<HolidayImportRow[]>([]);
  const [errors, setErrors] = useState<ImportError[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const canUpload = user?.role === 'principal' || user?.role === 'accountant' || user?.role === 'administrator';

  const loadData = async () => {
    if (!user?.branchId) return;
    const setupData = await getPrincipalSetup(user.branchId);
    setHolidays(setupData.holidays);
  };

  useEffect(() => {
    loadData().catch((error) => {
      console.error(error);
      setMessage('Could not load holiday data for upload.');
    });
  }, [user?.branchId]);

  const validateRows = (rows: Record<string, unknown>[]) => {
    const nextErrors: ImportError[] = [];
    const valid: HolidayImportRow[] = [];
    const seenDates = new Set<string>();
    const existingDates = new Set(holidays.map((holiday) => holiday.date));

    rows.forEach((row, index) => {
      const rowNumber = index + 2;
      const title = normalize(row.Title);
      const date = parseDateCell(row.Date);
      const description = normalize(row.Description);
      const rowErrors: string[] = [];

      if (!title) rowErrors.push('Title is required.');
      if (!date) rowErrors.push('Date must be valid and use YYYY-MM-DD.');
      if (date && seenDates.has(date)) rowErrors.push(`Duplicate date ${date} in upload.`);
      if (date && existingDates.has(date)) rowErrors.push(`Holiday already exists on ${date}.`);
      if (date) seenDates.add(date);

      if (rowErrors.length > 0) {
        nextErrors.push({ row: rowNumber, message: rowErrors.join(' ') });
        return;
      }
      valid.push({ row: rowNumber, title, date, description: description || undefined });
    });

    setPreview(valid);
    setErrors(nextErrors);
  };

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setMessage('');
    try {
      validateRows(await readRows(file, 'Holidays'));
    } catch (error) {
      setPreview([]);
      setErrors([{ row: 0, message: error instanceof Error ? error.message : 'Could not parse holiday file.' }]);
    }
  };

  const save = async () => {
    if (!user?.branchId || preview.length === 0) return;
    setSaving(true);
    try {
      await runInBatches(preview, (holiday) =>
        addHoliday(user.branchId as string, holiday.title, holiday.date, holiday.description)
      );
      setMessage(`Saved ${preview.length} holidays.`);
      setPreview([]);
      await loadData();
      notifySetupChanged();
      await onSaved?.();
    } finally {
      setSaving(false);
    }
  };

  if (!canUpload) return null;

  return (
    <section style={cardStyle}>
      {saving && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(4px)',
          zIndex: 99999, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: 48, height: 48, border: '4px solid #E5E7EB',
            borderTopColor: '#1E3A8A', borderRadius: '50%',
            animation: 'spin 1s linear infinite', marginBottom: 16
          }} />
          <div style={{ color: '#1F2937', fontSize: 18, fontWeight: 700 }}>Processing Bulk Upload...</div>
          <div style={{ color: '#6B7280', fontSize: 14, marginTop: 4 }}>Please do not close this window or navigate away.</div>
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ margin: 0, color: '#f8fafc', fontSize: 18 }}>Bulk Upload Holidays</h2>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>Upload `.xlsx` or `.csv` with headers: Title, Date, Description.</p>
        </div>
        <button type="button" onClick={() => downloadTemplate('Holidays')} style={secondaryButtonStyle}>Download Holiday Template</button>
      </div>
      {message && <p style={{ color: '#bfdbfe', fontSize: 13 }}>{message}</p>}
      <input type="file" accept=".xlsx,.xls,.csv" onChange={handleFile} style={{ marginTop: 12, color: '#cbd5e1' }} />
      <PreviewTable
        errors={errors}
        rows={preview}
        headers={['Row', 'Title', 'Date', 'Description']}
        renderRow={(row) => [row.row, row.title, row.date, row.description ?? '-']}
      />
      <button disabled={saving || preview.length === 0} onClick={save} style={buttonStyle}>Proceed to Save Holidays</button>
    </section>
  );
}

const selectStyle: CSSProperties = {
  padding: '10px 14px',
  borderRadius: 10,
  border: '1px solid rgba(148,163,184,0.2)',
  background: 'rgba(15,23,42,0.65)',
  color: '#f8fafc',
};

const cellHeaderStyle: CSSProperties = {
  padding: '10px 12px',
  textAlign: 'left',
  color: '#94a3b8',
  fontSize: 11,
  borderBottom: '1px solid rgba(148,163,184,0.14)',
};

const cellStyle: CSSProperties = {
  padding: '10px 12px',
  color: '#e2e8f0',
  fontSize: 13,
  borderBottom: '1px solid rgba(148,163,184,0.08)',
};
