import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import * as XLSX from 'xlsx';
import {
  Download,
  Eye,
  GraduationCap,
  Plus,
  Search,
  SquarePen,
  Upload,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../../auth/AuthProvider';
import {
  createStudent,
  getBranchStudents,
  getPrincipalSetup,
  type AcademicYearRecord,
  type ClassRecord,
  type StudentRecord,
} from '../../services/dataconnect';
import { notifySetupChanged, useSetupRefresh } from '../../hooks/useSetupRefresh';
import {
  StudentBadge,
  StudentButton,
  StudentCard,
  StudentCardHeader,
  StudentEmptyState,
  StudentField,
  StudentInput,
  StudentMetricCard,
  StudentPageHero,
  StudentSelect,
  StudentSkeletonBlock,
} from './student-ui';
import {
  buildStudentMetadata,
  formatAcademicYearLabel,
  formatClassLabel,
  getInitials,
  normalizeIndianPhone,
} from './student-utils';

function getStatusTone(status: string): 'neutral' | 'primary' | 'success' | 'warning' | 'danger' {
  const normalized = status.toLowerCase();
  if (normalized === 'active') return 'success';
  if (normalized === 'transferred') return 'warning';
  if (normalized === 'passout') return 'primary';
  return 'neutral';
}

function normalizeUploadCell(value: unknown) {
  return String(value ?? '').trim();
}

function normalizeUploadHeader(value: string) {
  return value.replace(/[^a-z0-9]/gi, '').toLowerCase();
}

function createUploadRowAccessor(row: Record<string, unknown>) {
  const normalizedEntries = new Map<string, unknown>();
  for (const [key, value] of Object.entries(row)) {
    normalizedEntries.set(normalizeUploadHeader(key), value);
  }

  return (...keys: string[]) => {
    for (const key of keys) {
      const directValue = row[key];
      if (normalizeUploadCell(directValue)) return directValue;
      const normalizedValue = normalizedEntries.get(normalizeUploadHeader(key));
      if (normalizeUploadCell(normalizedValue)) return normalizedValue;
    }

    for (const key of keys) {
      if (key in row) return row[key];
      const normalizedValue = normalizedEntries.get(normalizeUploadHeader(key));
      if (normalizedValue !== undefined) return normalizedValue;
    }

    return '';
  };
}

function parseDateCell(value: unknown) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10);
  if (typeof value === 'number') {
    const parsed = XLSX.SSF.parse_date_code(value);
    if (!parsed) return '';
    return `${parsed.y}-${String(parsed.m).padStart(2, '0')}-${String(parsed.d).padStart(2, '0')}`;
  }
  const text = normalizeUploadCell(value);
  if (!text) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(new Date(`${text}T00:00:00`).getTime())) return text;
  return '';
}

async function readSpreadsheetRows(file: File) {
  const extension = file.name.split('.').pop()?.toLowerCase();
  const workbook = extension === 'csv'
    ? XLSX.read(await file.text(), { type: 'string', raw: false })
    : XLSX.read(new Uint8Array(await file.arrayBuffer()), { type: 'array', cellDates: true });
  const worksheet = workbook.Sheets[workbook.SheetNames[0]];
  if (!worksheet) {
    throw new Error('The uploaded file does not contain any sheet data.');
  }
  return XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet, { defval: '', raw: false });
}

function downloadStudentTemplate() {
  const workbook = XLSX.utils.book_new();
  const rows = [
    {
      'Student Name': 'Aarav Sharma',
      'Admission Number': '2026-001',
      'Date of Birth': '2014-06-12',
      Gender: 'Male',
      'Father Name': 'Rohit Sharma',
      'Father Phone': '9876543210',
      'Mother Name': 'Neha Sharma',
      'Mother Phone': '',
      'Primary Phone': '',
      'Parent Email': 'rohit.sharma@example.com',
      Class: '6',
      Section: 'A',
    },
    {
      'Student Name': 'Anaya Reddy',
      'Admission Number': '2026-002',
      'Date of Birth': '2015-01-20',
      Gender: 'Female',
      'Father Name': 'Madhav Reddy',
      'Father Phone': '',
      'Mother Name': 'Suma Reddy',
      'Mother Phone': '9123456789',
      'Primary Phone': '',
      'Parent Email': 'suma.reddy@example.com',
      Class: '6',
      Section: '',
    },
  ];
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(rows), 'Students');
  XLSX.writeFile(workbook, 'student-bulk-upload-template.xlsx');
}

export default function StudentManagementExperience() {
  const navigate = useNavigate();
  const { user } = useAuthContext();

  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [academicYears, setAcademicYears] = useState<AcademicYearRecord[]>([]);
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedAcademicYearId, setSelectedAcademicYearId] = useState('');
  const [selectedClassId, setSelectedClassId] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [error, setError] = useState('');
  const [studentUploadAcademicYearId, setStudentUploadAcademicYearId] = useState('');
  const [studentUploadSaving, setStudentUploadSaving] = useState(false);
  const [studentUploadMessage, setStudentUploadMessage] = useState('');
  const [studentUploadMessageType, setStudentUploadMessageType] = useState<'success' | 'error' | 'warning'>('success');
  const uploadInputRef = useRef<HTMLInputElement | null>(null);
  const listTopRef = useRef<HTMLDivElement>(null);

  const deferredSearch = useDeferredValue(search);

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 20;

  useEffect(() => {
    setCurrentPage(1);
  }, [deferredSearch, selectedAcademicYearId, selectedClassId, selectedStatus]);

  const loadDirectory = useCallback(async (options?: { silent?: boolean }) => {
    const branchId = user?.branchId;
    if (!branchId) return;
    if (!options?.silent) setLoading(true);
    setError('');
    try {
      const [studentData, setup] = await Promise.all([
        getBranchStudents(branchId, undefined, 1200),
        getPrincipalSetup(branchId),
      ]);
      setStudents(studentData.students);
      setAcademicYears(setup.academicYears);
      setClasses(setup.classes);
    } catch (fetchError) {
      setError(fetchError instanceof Error ? fetchError.message : 'Unable to load students.');
    } finally {
      if (!options?.silent) setLoading(false);
    }
  }, [user?.branchId]);

  useEffect(() => {
    void loadDirectory();
  }, [loadDirectory]);

  useSetupRefresh(() => {
    void loadDirectory({ silent: true });
  });

  const classById = useMemo(
    () => new Map(classes.map((schoolClass) => [schoolClass.id, schoolClass])),
    [classes],
  );
  const yearById = useMemo(
    () => new Map(academicYears.map((academicYear) => [academicYear.id, academicYear])),
    [academicYears],
  );
  const activeYear = academicYears.find((academicYear) => academicYear.isActive) ?? academicYears[0];

  useEffect(() => {
    if (!studentUploadAcademicYearId && activeYear?.id) {
      setStudentUploadAcademicYearId(activeYear.id);
    }
    if (!selectedAcademicYearId && activeYear?.id) {
      setSelectedAcademicYearId(activeYear.id);
    }
  }, [activeYear?.id, studentUploadAcademicYearId, selectedAcademicYearId]);

  const filteredStudents = useMemo(() => {
    const query = deferredSearch.trim().toLowerCase();
    return students.filter((student) => {
      const year = classById.get(student.classId)?.academicYearId ?? '';
      const matchesSearch =
        !query ||
        student.name.toLowerCase().includes(query) ||
        (student.admissionNumber ?? '').toLowerCase().includes(query) ||
        (student.parent?.name ?? '').toLowerCase().includes(query) ||
        (student.parentPhone ?? '').toLowerCase().includes(query);
      const matchesYear = selectedAcademicYearId === 'all' || selectedAcademicYearId === year;
      const matchesClass = selectedClassId === 'all' || selectedClassId === student.classId;
      const matchesStatus = selectedStatus === 'all' || student.status.toLowerCase() === selectedStatus;
      return matchesSearch && matchesYear && matchesClass && matchesStatus;
    });
  }, [classById, deferredSearch, selectedAcademicYearId, selectedClassId, selectedStatus, students]);

  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredStudents.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredStudents, currentPage]);

  const activeStudents = students.filter((student) => student.status.toLowerCase() === 'active');
  const currentYearStudents = activeYear
    ? students.filter((student) => classById.get(student.classId)?.academicYearId === activeYear.id)
    : [];
  const contactGaps = students.filter((student) => !(student.parentPhone || student.parent?.phone));
  const uploadYear = academicYears.find((academicYear) => academicYear.id === studentUploadAcademicYearId) ?? null;
  const uploadYearClasses = useMemo(
    () => classes.filter((schoolClass) => schoolClass.academicYearId === studentUploadAcademicYearId),
    [classes, studentUploadAcademicYearId],
  );

  async function handleStudentUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !user?.branchId || !user?.organizationId) return;

    if (!studentUploadAcademicYearId) {
      setStudentUploadMessageType('warning');
      setStudentUploadMessage('Select an academic year before uploading students.');
      return;
    }
    if (uploadYearClasses.length === 0) {
      setStudentUploadMessageType('warning');
      setStudentUploadMessage('Configure classes for the selected academic year before uploading students.');
      return;
    }

    setStudentUploadSaving(true);
    setStudentUploadMessage('');
    setError('');

    try {
      const rows = await readSpreadsheetRows(file);
      if (rows.length === 0) {
        throw new Error('The uploaded sheet is empty. Download the sample template and fill at least one row.');
      }

      const existingAdmissionNumbers = new Set(
        students
          .filter((student) => classById.get(student.classId)?.academicYearId === studentUploadAcademicYearId)
          .map((student) => normalizeUploadCell(student.admissionNumber).toLowerCase())
          .filter(Boolean),
      );
      const existingFallbackKeys = new Set(
        students
          .filter((student) => classById.get(student.classId)?.academicYearId === studentUploadAcademicYearId)
          .map((student) => `${student.name.trim().toLowerCase()}::${student.classId}::${(student.parentPhone ?? '').replace(/\D/g, '')}`),
      );
      const fileAdmissionNumbers = new Set<string>();
      const fileFallbackKeys = new Set<string>();
      const errors: string[] = [];
      const preparedRowsWithNulls = rows.map((row, index) => {
        const getValue = createUploadRowAccessor(row);
        const rowNumber = index + 2;
        const name = normalizeUploadCell(getValue('Student Name', 'StudentName', 'Name'));
        const admissionNumber = normalizeUploadCell(
          getValue('Admission Number', 'Admission No', 'AdmissionNumber', 'Admission'),
        );
        const dob = parseDateCell(getValue('Date of Birth', 'DOB', 'Birth Date', 'DateOfBirth'));
        const gender = normalizeUploadCell(getValue('Gender'));
        const category = normalizeUploadCell(getValue('Category', 'Caste Category', 'Student Category'));
        const religion = normalizeUploadCell(getValue('Religion'));
        const fatherName = normalizeUploadCell(getValue('Father Name', 'FatherName'));
        const motherName = normalizeUploadCell(getValue('Mother Name', 'MotherName'));
        const fatherPhone = normalizeUploadCell(getValue('Father Phone', 'FatherPhone'));
        const motherPhone = normalizeUploadCell(getValue('Mother Phone', 'MotherPhone'));
        const primaryPhoneSource = normalizeUploadCell(
          getValue('Primary Phone', 'Parent Phone', 'PrimaryPhone', 'ParentPhone'),
        ) || fatherPhone || motherPhone;
        const parentPhone = normalizeIndianPhone(primaryPhoneSource);
        const parentEmail = normalizeUploadCell(getValue('Parent Email', 'ParentEmail'));
        const grade = Number(normalizeUploadCell(getValue('Class', 'Grade')));
        const section = normalizeUploadCell(getValue('Section')).toUpperCase() || 'A';
        const schoolClass = uploadYearClasses.find(
          (item) => item.grade === grade && item.section.toUpperCase() === section,
        );

        const rowErrors: string[] = [];

        if (!name) rowErrors.push(`Row ${rowNumber}: Student Name is required.`);
        if (!fatherName) rowErrors.push(`Row ${rowNumber}: Father Name is required.`);
        if (!motherName) rowErrors.push(`Row ${rowNumber}: Mother Name is required.`);
        if (!primaryPhoneSource) {
          rowErrors.push(`Row ${rowNumber}: at least one contact number is required. Use Primary Phone, Father Phone, or Mother Phone.`);
        } else if (!/^\+91\d{10}$/.test(parentPhone)) {
          rowErrors.push(`Row ${rowNumber}: enter a valid Indian phone number for the family contact.`);
        }
        if (!Number.isInteger(grade) || grade < 1) rowErrors.push(`Row ${rowNumber}: Class must be a numeric grade.`);
        if (!schoolClass) rowErrors.push(`Row ${rowNumber}: Class ${grade}-${section} is not configured for ${uploadYear?.name ?? 'the selected year'}.`);

        const fallbackKey = schoolClass
          ? `${name.trim().toLowerCase()}::${schoolClass.id}::${parentPhone.replace(/\D/g, '')}`
          : '';
        if (admissionNumber) {
          const normalizedAdmissionNumber = admissionNumber.toLowerCase();
          if (existingAdmissionNumbers.has(normalizedAdmissionNumber)) {
            rowErrors.push(`Row ${rowNumber}: Admission Number "${admissionNumber}" already exists for this academic year.`);
          }
          if (fileAdmissionNumbers.has(normalizedAdmissionNumber)) {
            rowErrors.push(`Row ${rowNumber}: Admission Number "${admissionNumber}" is duplicated inside the file.`);
          }
          
          if (rowErrors.length === 0) {
            fileAdmissionNumbers.add(normalizedAdmissionNumber);
          }
        } else if (fallbackKey) {
          if (existingFallbackKeys.has(fallbackKey)) {
            rowErrors.push(`Row ${rowNumber}: ${name} with the same contact already exists in this class.`);
          }
          if (fileFallbackKeys.has(fallbackKey)) {
            rowErrors.push(`Row ${rowNumber}: ${name} is duplicated inside the file for the same class and contact.`);
          }
          
          if (rowErrors.length === 0) {
            fileFallbackKeys.add(fallbackKey);
          }
        }

        if (rowErrors.length > 0) {
          errors.push(...rowErrors);
          return null;
        }

        return {
          name,
          admissionNumber,
          dob: dob || undefined,
          gender,
          category,
          religion,
          fatherName,
          fatherPhone,
          motherName,
          motherPhone,
          parentPhone,
          parentEmail: parentEmail || undefined,
          classId: schoolClass?.id ?? '',
        };
      });

      const preparedRows = preparedRowsWithNulls.filter((row): row is NonNullable<typeof row> => row !== null);

      if (preparedRows.length === 0 && errors.length > 0) {
        throw new Error(errors.slice(0, 8).join(' ') + (errors.length > 8 ? ' Resolve the remaining rows and upload again.' : ''));
      }

      for (const row of preparedRows) {
        await createStudent({
          organizationId: user.organizationId,
          branchId: user.branchId,
          classId: row.classId,
          name: row.name,
          dob: row.dob,
          gender: row.gender,
          category: row.category || undefined,
          admissionNumber: row.admissionNumber,
          fatherName: row.fatherName,
          motherName: row.motherName,
          parentPhone: normalizeIndianPhone(row.parentPhone),
          parentEmail: row.parentEmail,
          religion: row.religion || undefined,
          parentHighestQualification: buildStudentMetadata('', {
            category: row.category,
            religion: row.religion,
            fatherPhone: row.fatherPhone,
            motherPhone: row.motherPhone,
          }),
        });
      }

      notifySetupChanged();
      await loadDirectory({ silent: true });
      if (errors.length > 0) {
        setStudentUploadMessageType('warning');
        setStudentUploadMessage(
          `Uploaded ${preparedRows.length} students successfully. Skipped ${rows.length - preparedRows.length} invalid rows:\n${errors.slice(0, 5).join('\n')}${errors.length > 5 ? '\n...and more.' : ''}`,
        );
      } else {
        setStudentUploadMessageType('success');
        setStudentUploadMessage(`${preparedRows.length} students uploaded successfully for ${uploadYear?.name ?? 'the selected academic year'}.`);
      }
    } catch (uploadError) {
      setStudentUploadMessageType('error');
      setStudentUploadMessage(uploadError instanceof Error ? uploadError.message : 'Student bulk upload failed.');
    } finally {
      setStudentUploadSaving(false);
    }
  }

  return (
    <div className="grid gap-6">
      {/* ════════════════ UPLOAD OVERLAY (FREEZE SCREEN) ════════════════ */}
      {studentUploadSaving && (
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
      <StudentPageHero
        eyebrow="Students"
        title="Student directory"
        description="Search, edit, and bulk onboard students with a cleaner workflow while keeping promotions and transfers in the dedicated progression screen."
        actions={
          <>
            <StudentButton tone="secondary" onClick={() => navigate('/students/promotion')}>
              <GraduationCap className="h-4 w-4" />
              Student progression
            </StudentButton>
            <StudentButton onClick={() => navigate('/students/add')}>
              <Plus className="h-4 w-4" />
              Add student
            </StudentButton>
          </>
        }
      />

      {error ? (
        <div className="rounded-2xl border border-[rgba(220,38,38,0.16)] bg-[rgba(220,38,38,0.08)] px-4 py-3 text-sm text-[var(--vn-color-error-600)]">
          {error}
        </div>
      ) : null}

      <StudentCard>
        <StudentCardHeader
          title="Bulk Upload"
          description="Choose an academic year, download the sample template, then upload student rows with the minimum required parent contact details."
          action={<StudentBadge>{uploadYearClasses.length} classes ready</StudentBadge>}
        />
        <div className="grid gap-4 px-5 py-5 lg:grid-cols-[minmax(220px,0.8fr)_minmax(0,1.4fr)_auto] lg:items-end lg:px-6">
          <StudentField label="Academic year for upload" required>
            <StudentSelect
              value={studentUploadAcademicYearId}
              onChange={(event) => setStudentUploadAcademicYearId(event.target.value)}
            >
              <option value="">Select academic year</option>
              {academicYears.map((academicYear) => (
                <option key={academicYear.id} value={academicYear.id}>
                  {academicYear.name}
                </option>
              ))}
            </StudentSelect>
          </StudentField>
          <div className="rounded-3xl border border-[rgba(148,163,184,0.18)] bg-[var(--vn-surface-muted)] px-4 py-4 text-sm text-[var(--vn-text-muted)]">
            Required columns: Student Name, Father Name, Mother Name, Class. At least one number is compulsory and becomes the saved primary contact for the student.
            Section defaults to <strong className="text-[var(--vn-text-default)]">A</strong> when left blank.
          </div>
          <div className="flex flex-wrap gap-3">
            <StudentButton tone="ghost" onClick={downloadStudentTemplate}>
              <Download className="h-4 w-4" />
              Sample template
            </StudentButton>
            <StudentButton
              onClick={() => uploadInputRef.current?.click()}
              disabled={studentUploadSaving || !studentUploadAcademicYearId}
              loading={studentUploadSaving}
            >
              <Upload className="h-4 w-4" />
              Upload students
            </StudentButton>
            <input
              ref={uploadInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleStudentUpload}
              className="hidden"
            />
          </div>
        </div>
        {studentUploadMessage ? (
          <div
            className={`mx-5 mb-5 rounded-2xl px-4 py-3 text-sm lg:mx-6 ${
              studentUploadMessageType === 'success'
                ? 'border border-[rgba(22,163,74,0.18)] bg-[rgba(22,163,74,0.08)] text-[var(--vn-color-success-600)]'
                : studentUploadMessageType === 'warning'
                  ? 'border border-[rgba(217,119,6,0.18)] bg-[rgba(217,119,6,0.08)] text-[var(--vn-color-warning-600)]'
                  : 'border border-[rgba(220,38,38,0.16)] bg-[rgba(220,38,38,0.08)] text-[var(--vn-color-error-600)]'
            }`}
          >
            {studentUploadMessage}
          </div>
        ) : null}
      </StudentCard>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StudentMetricCard label="Total students" value={String(students.length)} hint="Complete branch enrolment directory" tone="accent" />
        <StudentMetricCard label="Active students" value={String(activeStudents.length)} hint="Currently enrolled and in-session" />
        <StudentMetricCard label="Current academic year" value={String(currentYearStudents.length)} hint={activeYear?.name || 'Academic year pending'} tone="success" />
        <StudentMetricCard label="Contact gaps" value={String(contactGaps.length)} hint="Records missing a primary parent phone" />
      </div>

      <div ref={listTopRef} className="scroll-mt-6" />
      <StudentCard>
        <StudentCardHeader
          title="Directory"
          description="Use the search and focused filters to reach the right student in a few seconds."
          action={<StudentBadge>{filteredStudents.length} results</StudentBadge>}
        />
        <div className="grid gap-4 px-5 py-5 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] lg:items-end lg:px-6">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--vn-text-muted)]" />
            <StudentInput
              className="pl-11"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, admission number, parent, or phone"
            />
          </div>
          <StudentField label="Academic year">
            <StudentSelect value={selectedAcademicYearId} onChange={(event) => setSelectedAcademicYearId(event.target.value)}>
              <option value="all">All academic years</option>
              {academicYears.map((academicYear) => (
                <option key={academicYear.id} value={academicYear.id}>{academicYear.name}</option>
              ))}
            </StudentSelect>
          </StudentField>
          <StudentField label="Class">
            <StudentSelect value={selectedClassId} onChange={(event) => setSelectedClassId(event.target.value)}>
              <option value="all">All classes</option>
              {classes
                .filter((schoolClass) => selectedAcademicYearId === 'all' || schoolClass.academicYearId === selectedAcademicYearId)
                .map((schoolClass) => (
                  <option key={schoolClass.id} value={schoolClass.id}>
                    Grade {schoolClass.grade} · Section {schoolClass.section}
                  </option>
                ))}
            </StudentSelect>
          </StudentField>
          <StudentField label="Status">
            <StudentSelect value={selectedStatus} onChange={(event) => setSelectedStatus(event.target.value)}>
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="transferred">Transferred</option>
              <option value="passout">Passout</option>
            </StudentSelect>
          </StudentField>
        </div>
      </StudentCard>

      {loading ? (
        <StudentCard className="overflow-hidden">
          <div className="grid gap-3 p-6">
            {Array.from({ length: 6 }, (_, index) => (
              <StudentSkeletonBlock key={index} className="h-16 w-full" />
            ))}
          </div>
        </StudentCard>
      ) : filteredStudents.length === 0 ? (
        <StudentEmptyState
          title="No students match this view yet"
          description="Adjust the search or filters, or add a fresh student if you are starting a new batch."
          action={<StudentButton onClick={() => navigate('/students/add')}>Add student</StudentButton>}
        />
      ) : (
        <>
          <StudentCard className="hidden overflow-hidden lg:block">
            <div className="overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-0">
                <thead className="sticky top-0 z-10 bg-[var(--vn-surface-card)]">
                  <tr>
                    {['Student', 'Class', 'Academic year', 'Admission no.', 'Status', 'Actions'].map((heading) => (
                      <th
                        key={heading}
                        className="border-b border-[rgba(226,232,240,0.9)] px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-[var(--vn-text-muted)]"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginatedStudents.map((student, index) => {
                    const schoolClass = classById.get(student.classId);
                    const academicYear = yearById.get(schoolClass?.academicYearId ?? '');

                    return (
                      <tr key={student.id} className={`transition-colors hover:bg-[rgba(248,250,252,0.9)] ${index % 2 === 1 ? 'bg-[rgba(248,250,252,0.6)]' : ''}`}>
                        <td className="border-b border-[rgba(226,232,240,0.72)] px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(37,99,235,0.08)] text-sm font-semibold text-[var(--vn-color-primary-700)]">
                              {getInitials(student.name)}
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{student.name}</div>
                              <div className="mt-1 text-sm text-[var(--vn-text-muted)]">{student.parent?.name || student.fatherName || 'Parent not linked'}</div>
                            </div>
                          </div>
                        </td>
                        <td className="border-b border-[rgba(226,232,240,0.72)] px-6 py-4 text-sm text-[var(--vn-text-default)]">
                          {formatClassLabel(student.class)}
                        </td>
                        <td className="border-b border-[rgba(226,232,240,0.72)] px-6 py-4 text-sm text-[var(--vn-text-default)]">
                          {formatAcademicYearLabel(academicYear)}
                        </td>
                        <td className="border-b border-[rgba(226,232,240,0.72)] px-6 py-4 text-sm text-[var(--vn-text-default)]">
                          {student.admissionNumber || 'Not assigned'}
                        </td>
                        <td className="border-b border-[rgba(226,232,240,0.72)] px-6 py-4">
                          <StudentBadge tone={getStatusTone(student.status)}>{student.status}</StudentBadge>
                        </td>
                        <td className="border-b border-[rgba(226,232,240,0.72)] px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            <StudentButton
                              tone="ghost"
                              className="px-3 py-2"
                              onClick={() => navigate(`/students/profile?studentId=${student.id}`)}
                            >
                              <Eye className="h-4 w-4" />
                              View
                            </StudentButton>
                            <StudentButton
                              tone="ghost"
                              className="px-3 py-2"
                              onClick={() => navigate(`/students/add?studentId=${student.id}`)}
                            >
                              <SquarePen className="h-4 w-4" />
                              Edit
                            </StudentButton>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </StudentCard>

          <div className="grid gap-4 lg:hidden">
            {paginatedStudents.map((student) => {
              const schoolClass = classById.get(student.classId);
              const academicYear = yearById.get(schoolClass?.academicYearId ?? '');

              return (
                <StudentCard key={student.id} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(37,99,235,0.08)] text-sm font-semibold text-[var(--vn-color-primary-700)]">
                        {getInitials(student.name)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{student.name}</div>
                        <div className="mt-1 text-sm text-[var(--vn-text-muted)]">{student.admissionNumber || 'Admission pending'}</div>
                      </div>
                    </div>
                    <StudentBadge tone={getStatusTone(student.status)}>{student.status}</StudentBadge>
                  </div>

                  <div className="mt-5 grid gap-3 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[var(--vn-text-muted)]">Class</span>
                      <span className="font-medium text-[var(--vn-text-default)]">{formatClassLabel(student.class)}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[var(--vn-text-muted)]">Academic year</span>
                      <span className="font-medium text-[var(--vn-text-default)]">{formatAcademicYearLabel(academicYear)}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[var(--vn-text-muted)]">Parent phone</span>
                      <span className="font-medium text-[var(--vn-text-default)]">{student.parentPhone || student.parent?.phone || 'Missing'}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <StudentButton tone="ghost" className="flex-1" onClick={() => navigate(`/students/profile?studentId=${student.id}`)}>
                      View
                    </StudentButton>
                    <StudentButton tone="ghost" className="flex-1" onClick={() => navigate(`/students/add?studentId=${student.id}`)}>
                      Edit
                    </StudentButton>
                  </div>
                </StudentCard>
              );
            })}
          </div>

          {filteredStudents.length > rowsPerPage && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-[var(--vn-text-muted)]">
                Showing {((currentPage - 1) * rowsPerPage) + 1} to {Math.min(currentPage * rowsPerPage, filteredStudents.length)} of {filteredStudents.length} students
              </span>
              <div className="flex gap-2">
                <StudentButton
                  tone="secondary"
                  disabled={currentPage === 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    listTopRef.current?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Previous
                </StudentButton>
                <StudentButton
                  tone="secondary"
                  disabled={currentPage >= Math.ceil(filteredStudents.length / rowsPerPage)}
                  onClick={() => {
                    setCurrentPage((p) => p + 1);
                    listTopRef.current?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Next
                </StudentButton>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
