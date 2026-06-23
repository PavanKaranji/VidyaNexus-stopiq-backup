import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { CalendarClock, Pencil, Trash2 } from 'lucide-react';
import { useAuthContext } from '../auth/AuthProvider';
import { notifyToast } from '../components/Toast';
import LoadingOverlay from '../components/LoadingOverlay';
import {
  createExamSchedule,
  deleteExamSchedule,
  getBranchExamSchedules,
  getPrincipalSetup,
  updateExamSchedule,
  type ExamScheduleRecord,
} from '../services/dataconnect';

const EXAM_TYPES = [
  ['unit_test', 'Unit Test'],
  ['test', 'Test'],
  ['mid_term', 'Mid Term'],
  ['final', 'Final'],
] as const;

type FormState = {
  id?: string;
  academicYearId: string;
  classId: string;
  classSubjectId: string;
  subject: string;
  examType: string;
  examLabel: string;
  examDate: string;
  startTime: string;
  endTime: string;
  maxMarks: string;
  syllabus: string;
  instructions: string;
};

const initialForm: FormState = {
  academicYearId: '',
  classId: '',
  classSubjectId: '',
  subject: '',
  examType: 'unit_test',
  examLabel: 'Unit Test 1',
  examDate: '',
  startTime: '09:00',
  endTime: '10:00',
  maxMarks: '',
  syllabus: '',
  instructions: '',
};

export default function ExamScheduleManagement() {
  const { user } = useAuthContext();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [classes, setClasses] = useState<any[]>([]);
  const [classSubjects, setClassSubjects] = useState<any[]>([]);
  const [schedules, setSchedules] = useState<ExamScheduleRecord[]>([]);
  const [form, setForm] = useState<FormState>(initialForm);

  const branchId = user?.branchId;
  const activeYear = useMemo(
    () => classes.find((item) => item.id === form.classId)?.academicYearId ?? form.academicYearId,
    [classes, form.academicYearId, form.classId],
  );
  const subjectsForClass = useMemo(
    () => classSubjects.filter((subject) => subject.classId === form.classId),
    [classSubjects, form.classId],
  );

  const load = async () => {
    if (!branchId) return;
    setLoading(true);
    try {
      const setup = await getPrincipalSetup(branchId);
      setClasses(setup.classes ?? []);
      setClassSubjects(setup.classSubjects ?? []);
      setSchedules(await getBranchExamSchedules(branchId));
    } catch (error) {
      notifyToast({ message: error instanceof Error ? error.message : 'Could not load exam schedule.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [branchId]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.classId || !activeYear || !form.subject.trim() || !form.examLabel.trim() || !form.examDate || !form.startTime || !form.endTime) {
      notifyToast({ message: 'Class, subject, exam label, date, and time are mandatory.', type: 'error' });
      return;
    }
    if (form.startTime >= form.endTime) {
      notifyToast({ message: 'End time must be after start time.', type: 'error' });
      return;
    }
    setSaving(true);
    try {
      const payload = {
        academicYearId: activeYear,
        classId: form.classId,
        classSubjectId: form.classSubjectId || null,
        subject: form.subject.trim(),
        examType: form.examType,
        examLabel: form.examLabel.trim(),
        examDate: form.examDate,
        startTime: form.startTime,
        endTime: form.endTime,
        maxMarks: form.maxMarks ? Number(form.maxMarks) : null,
        syllabus: form.syllabus || null,
        instructions: form.instructions || null,
      };
      if (form.id) {
        await updateExamSchedule(form.id, payload);
        notifyToast({ message: 'Exam schedule updated.', type: 'success' });
      } else {
        await createExamSchedule(payload);
        notifyToast({ message: 'Exam schedule saved.', type: 'success' });
      }
      setForm(initialForm);
      await load();
    } catch (error) {
      notifyToast({ message: error instanceof Error ? error.message : 'Could not save exam schedule.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const edit = (item: ExamScheduleRecord) => {
    setForm({
      id: item.id,
      academicYearId: item.academicYearId,
      classId: item.classId,
      classSubjectId: item.classSubjectId ?? '',
      subject: item.subject,
      examType: item.examType,
      examLabel: item.examLabel,
      examDate: String(item.examDate).split('T')[0],
      startTime: item.startTime,
      endTime: item.endTime,
      maxMarks: item.maxMarks == null ? '' : String(item.maxMarks),
      syllabus: item.syllabus ?? '',
      instructions: item.instructions ?? '',
    });
  };

  const remove = async (item: ExamScheduleRecord) => {
    if (!window.confirm(`Delete ${item.examLabel} - ${item.subject}?`)) return;
    setSaving(true);
    try {
      await deleteExamSchedule(item.id);
      setSchedules((current) => current.filter((entry) => entry.id !== item.id));
      notifyToast({ message: 'Exam schedule deleted.', type: 'success' });
    } catch (error) {
      notifyToast({ message: error instanceof Error ? error.message : 'Could not delete schedule.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <LoadingOverlay visible={loading || saving} message={saving ? 'Saving exam schedule...' : 'Loading exam schedule...'} />
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black text-[var(--vn-text-strong)]">Exam Schedule</h1>
          <p className="text-sm font-medium text-[var(--vn-text-muted)]">
            Configure Unit Tests, Tests, Mid Term, and Final exam dates and timings.
          </p>
        </div>
      </header>

      <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-[var(--vn-border-subtle)] bg-white p-5 shadow-sm lg:grid-cols-4">
        <select className="rounded-xl border px-3 py-2" value={form.classId} onChange={(event) => setForm((value) => ({ ...value, classId: event.target.value, classSubjectId: '', subject: '' }))}>
          <option value="">Select class</option>
          {classes.map((item) => <option key={item.id} value={item.id}>Grade {item.grade}-{String(item.section).toUpperCase()}</option>)}
        </select>
        <select className="rounded-xl border px-3 py-2" value={form.classSubjectId} onChange={(event) => {
          const subject = subjectsForClass.find((item) => item.id === event.target.value);
          setForm((value) => ({ ...value, classSubjectId: event.target.value, subject: subject?.subjectName ?? '' }));
        }}>
          <option value="">Custom / general subject</option>
          {subjectsForClass.map((item) => <option key={item.id} value={item.id}>{item.subjectName}</option>)}
        </select>
        <input className="rounded-xl border px-3 py-2" placeholder="Subject" value={form.subject} onChange={(event) => setForm((value) => ({ ...value, subject: event.target.value }))} />
        <select className="rounded-xl border px-3 py-2" value={form.examType} onChange={(event) => setForm((value) => ({ ...value, examType: event.target.value }))}>
          {EXAM_TYPES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <input className="rounded-xl border px-3 py-2" placeholder="Exam label (Unit Test 1)" value={form.examLabel} onChange={(event) => setForm((value) => ({ ...value, examLabel: event.target.value }))} />
        <input className="rounded-xl border px-3 py-2" type="date" value={form.examDate} onChange={(event) => setForm((value) => ({ ...value, examDate: event.target.value }))} />
        <input className="rounded-xl border px-3 py-2" type="time" value={form.startTime} onChange={(event) => setForm((value) => ({ ...value, startTime: event.target.value }))} />
        <input className="rounded-xl border px-3 py-2" type="time" value={form.endTime} onChange={(event) => setForm((value) => ({ ...value, endTime: event.target.value }))} />
        <input className="rounded-xl border px-3 py-2" type="number" min="0" placeholder="Max marks" value={form.maxMarks} onChange={(event) => setForm((value) => ({ ...value, maxMarks: event.target.value }))} />
        <input className="rounded-xl border px-3 py-2 lg:col-span-2" placeholder="Syllabus / chapters" value={form.syllabus} onChange={(event) => setForm((value) => ({ ...value, syllabus: event.target.value }))} />
        <input className="rounded-xl border px-3 py-2" placeholder="Instructions" value={form.instructions} onChange={(event) => setForm((value) => ({ ...value, instructions: event.target.value }))} />
        <div className="flex gap-2 lg:col-span-4">
          <button className="rounded-xl bg-[var(--vn-color-primary-700)] px-5 py-2 font-bold text-white" disabled={saving}>{form.id ? 'Update Schedule' : 'Save Schedule'}</button>
          {form.id && <button type="button" className="rounded-xl border px-5 py-2 font-bold" onClick={() => setForm(initialForm)}>Cancel Edit</button>}
        </div>
      </form>

      <div className="grid gap-3">
        {schedules.map((item) => (
          <article key={item.id} className="rounded-2xl border border-[var(--vn-border-subtle)] bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <CalendarClock className="h-5 w-5 text-[var(--vn-color-primary-700)]" />
                  <h2 className="truncate text-lg font-black text-[var(--vn-text-strong)]">{item.examLabel} - {item.subject}</h2>
                </div>
                <p className="mt-1 text-sm font-semibold text-[var(--vn-text-muted)]">
                  Grade {item.classInfo.grade}-{String(item.classInfo.section).toUpperCase()} · {String(item.examDate).split('T')[0]} · {item.startTime}-{item.endTime}
                </p>
                <p className="mt-2 text-sm text-[var(--vn-text-muted)]">
                  Created by {item.creator.name}. Last updated by {item.updater.name}.
                </p>
                {item.syllabus && <p className="mt-2 text-sm text-[var(--vn-text-strong)]">Syllabus: {item.syllabus}</p>}
              </div>
              <div className="flex gap-2">
                <button className="rounded-lg border p-2" onClick={() => edit(item)}><Pencil className="h-4 w-4" /></button>
                <button className="rounded-lg border p-2 text-red-600" onClick={() => remove(item)}><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          </article>
        ))}
        {!loading && schedules.length === 0 && (
          <div className="rounded-2xl border border-dashed bg-white p-8 text-center font-semibold text-[var(--vn-text-muted)]">
            No exam schedules configured yet.
          </div>
        )}
      </div>
    </div>
  );
}
