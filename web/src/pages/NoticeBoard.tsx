import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Bell, Megaphone, Radio, Send } from 'lucide-react';

import { useAuthContext } from '../auth/AuthProvider';
import LoadingOverlay from '../components/LoadingOverlay';
import {
  createNotification,
  getBranchStudents,
  getPrincipalSetup,
  type StudentRecord,
} from '../services/dataconnect';

type NoticeTab = 'memo' | 'activity' | 'school_feed';

type FormState = {
  title: string;
  message: string;
  socialUrl: string;
};

const tabCopy: Record<
  NoticeTab,
  { label: string; title: string; description: string; icon: typeof Bell }
> = {
  memo: {
    label: 'Memo',
    title: 'Memo Notice',
    description: 'Operational updates for a class, section, or the full school audience.',
    icon: Bell,
  },
  activity: {
    label: 'Activities',
    title: 'Activity Update',
    description: 'Share event plans, rehearsal notes, and participation reminders.',
    icon: Megaphone,
  },
  school_feed: {
    label: 'School Feed',
    title: 'School Feed Post',
    description: 'Attach a social media URL so recipients can open the published school post.',
    icon: Radio,
  },
};

function normalizeStatus(value: unknown) {
  return String(value ?? 'active').trim().toLowerCase();
}

export default function NoticeBoard() {
  const { user } = useAuthContext();
  const [activeTab, setActiveTab] = useState<NoticeTab>('memo');
  const [form, setForm] = useState<FormState>({
    title: '',
    message: '',
    socialUrl: '',
  });
  const [allClasses, setAllClasses] = useState(true);
  const [selectedGrades, setSelectedGrades] = useState<number[]>([]);
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [selectedClassIds, setSelectedClassIds] = useState<string[]>([]);
  const [classes, setClasses] = useState<
    Array<{
      id: string;
      academicYearId: string;
      grade: number;
      section: string;
      classLabel: string;
    }>
  >([]);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (!user?.branchId) {
        if (!cancelled) setLoading(false);
        return;
      }

      setLoading(true);
      setMessage(null);

      try {
        const [setup, studentData] = await Promise.all([
          getPrincipalSetup(user.branchId),
          getBranchStudents(user.branchId, undefined, 1000),
        ]);
        const activeAcademicYearId =
          setup.academicYears.find((year) => year.isActive)?.id ??
          setup.academicYears[0]?.id ??
          null;
        const currentClasses = (setup.classes ?? [])
          .filter((schoolClass) =>
            activeAcademicYearId ? schoolClass.academicYearId === activeAcademicYearId : true,
          )
          .map((schoolClass) => ({
            id: schoolClass.id,
            academicYearId: schoolClass.academicYearId,
            grade: schoolClass.grade,
            section: schoolClass.section.toUpperCase(),
            classLabel: `${schoolClass.grade}-${schoolClass.section.toUpperCase()}`,
          }))
          .sort((left, right) => left.grade - right.grade || left.section.localeCompare(right.section));

        if (!cancelled) {
          setClasses(currentClasses);
          setStudents(studentData.students ?? []);
        }
      } catch (error) {
        if (!cancelled) {
          setMessage(error instanceof Error ? error.message : 'Could not load notice board data.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [user?.branchId]);

  const grades = useMemo(
    () => Array.from(new Set(classes.map((item) => item.grade))).sort((left, right) => left - right),
    [classes],
  );

  const sections = useMemo(
    () => Array.from(new Set(classes.map((item) => item.section))).sort(),
    [classes],
  );

  const visibleClasses = useMemo(() => {
    let filtered = classes;
    if (selectedGrades.length > 0) {
      const gradeSet = new Set(selectedGrades);
      filtered = filtered.filter((item) => gradeSet.has(item.grade));
    }
    if (selectedSections.length === 0) {
      return filtered;
    }
    const sectionSet = new Set(selectedSections);
    return filtered.filter((item) => sectionSet.has(item.section));
  }, [classes, selectedGrades, selectedSections]);

  const targetClassIds = useMemo(() => {
    if (allClasses) {
      return classes.map((item) => item.id);
    }
    if (selectedClassIds.length > 0) {
      return selectedClassIds;
    }
    if (selectedGrades.length > 0 || selectedSections.length > 0) {
      return visibleClasses.map((item) => item.id);
    }
    if (selectedSections.length > 0) {
      return visibleClasses.map((item) => item.id);
    }
    return [];
  }, [allClasses, classes, selectedClassIds, selectedGrades, selectedSections, visibleClasses]);

  const classLabelById = useMemo(
    () => new Map(classes.map((item) => [item.id, item.classLabel])),
    [classes],
  );

  const audienceTargets = useMemo(() => {
    const classIdSet = new Set(targetClassIds);
    const targets = new Map<string, { userId: string; classId: string; classLabel: string }>();
    for (const student of students) {
      const classId = student.classId;
      const parentId = student.parentId ?? null;
      if (!classIdSet.has(classId) || !parentId || normalizeStatus(student.status) !== 'active') {
        continue;
      }
      const key = `${parentId}|${classId}`;
      if (!targets.has(key)) {
        targets.set(key, {
          userId: parentId,
          classId,
          classLabel: classLabelById.get(classId) ?? 'Selected class',
        });
      }
    }
    return Array.from(targets.values());
  }, [classLabelById, students, targetClassIds]);

  const selectedCountLabel =
    targetClassIds.length === 0
      ? 'No classes selected'
      : `${targetClassIds.length} class${targetClassIds.length === 1 ? '' : 'es'} targeted`;

  const recipientCountLabel = `${audienceTargets.length} parent notification${
    audienceTargets.length === 1 ? '' : 's'
  } ready`;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!user?.branchId) {
      setMessage('Missing branch context for this account.');
      return;
    }

    const title = form.title.trim();
    const body = form.message.trim();
    const socialUrl = form.socialUrl.trim();

    if (!title || !body) {
      setMessage('Add both a title and a message before sending.');
      return;
    }
    if (targetClassIds.length === 0) {
      setMessage('Choose all classes, a section, or at least one class.');
      return;
    }
    if (activeTab === 'school_feed') {
      let isValidUrl = false;
      try {
        const parsed = new URL(socialUrl);
        isValidUrl = ['http:', 'https:'].includes(parsed.protocol);
      } catch {
        isValidUrl = false;
      }
      if (!socialUrl || !isValidUrl) {
        setMessage('Add a valid social media URL for school feed notices.');
        return;
      }
    }
    if (audienceTargets.length === 0) {
      setMessage('No active parents were found for the selected audience.');
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      const notificationType =
        activeTab === 'activity' ? 'activity' : activeTab === 'school_feed' ? 'school_feed' : 'memo';
      const metadata = JSON.stringify({
        kind: notificationType,
        targetClassIds,
        url: activeTab === 'school_feed' ? socialUrl : null,
        createdAt: new Date().toISOString(),
      });

      await Promise.allSettled(
        audienceTargets.map((target) =>
          createNotification({
            userId: target.userId,
            title,
            message:
              activeTab === 'school_feed'
                ? `${target.classLabel} • ${body}\nOpen: ${socialUrl}`
                : `${target.classLabel} • ${body}`,
            type: notificationType,
            classId: target.classId,
            clickAction: activeTab === 'school_feed' ? socialUrl : null,
            metadata,
          }),
        ),
      );

      setForm({ title: '', message: '', socialUrl: '' });
      setMessage(`${tabCopy[activeTab].label} sent to ${audienceTargets.length} parent targets.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not send the notice.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <LoadingOverlay visible={loading} message="Loading notice board…" hint="Fetching classes and student data." />
      <section className="rounded-[28px] bg-[linear-gradient(135deg,#0f172a,#1d4ed8)] px-6 py-6 text-white shadow-xl">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-blue-100">Notice Board</p>
        <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Memo, Activities, and School Feed</h1>
            <p className="mt-2 max-w-3xl text-sm text-blue-100">
              Publish parent-facing class notices from one place. Target all classes, selected sections, or exact grade-section combinations without leaving the admin workspace.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-blue-50 backdrop-blur">
            <p className="font-semibold">{selectedCountLabel}</p>
            <p className="mt-1 text-blue-100">{recipientCountLabel}</p>
          </div>
        </div>
      </section>

      {message && (
        <div className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-900">
          {message}
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <form onSubmit={handleSubmit} className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-wrap gap-3">
            {(Object.keys(tabCopy) as NoticeTab[]).map((tab) => {
              const current = tabCopy[tab];
              const Icon = current.icon;
              const active = tab === activeTab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? 'bg-slate-900 text-white shadow-lg'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {current.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-3xl bg-slate-50 p-5">
            <h2 className="text-lg font-bold text-slate-900">{tabCopy[activeTab].title}</h2>
            <p className="mt-1 text-sm text-slate-600">{tabCopy[activeTab].description}</p>
          </div>

          <div className="mt-6 grid gap-4">
            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              Title
              <input
                value={form.title}
                onChange={(event) => setForm((previous) => ({ ...previous, title: event.target.value }))}
                placeholder={activeTab === 'memo' ? 'Transport memo' : activeTab === 'activity' ? 'Sports day practice' : 'Instagram school feed'}
                className="rounded-2xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              Message
              <textarea
                value={form.message}
                onChange={(event) => setForm((previous) => ({ ...previous, message: event.target.value }))}
                placeholder="Write the message that parents should receive."
                rows={5}
                className="rounded-2xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            {activeTab === 'school_feed' && (
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Social Media URL
                <input
                  value={form.socialUrl}
                  onChange={(event) => setForm((previous) => ({ ...previous, socialUrl: event.target.value }))}
                  placeholder="https://instagram.com/... or https://facebook.com/..."
                  className="rounded-2xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </label>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading || saving}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Send className="h-4 w-4" />
              {saving ? 'Sending...' : `Send ${tabCopy[activeTab].label}`}
            </button>
            <button
              type="button"
              onClick={() => setForm({ title: '', message: '', socialUrl: '' })}
              className="rounded-2xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Clear Draft
            </button>
          </div>
        </form>

        <aside className="space-y-6">
          <section className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Megaphone className="h-5 w-5 text-slate-700" />
                  <h2 className="text-lg font-bold text-slate-900">Audience</h2>
                </div>
                <p className="mt-1 text-sm text-slate-600">Target all classes, filter by section, or pick exact classes.</p>
              </div>
              <label className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                    checked={allClasses}
                    onChange={(event) => {
                      const enabled = event.target.checked;
                      setAllClasses(enabled);
                      if (enabled) {
                        setSelectedGrades([]);
                        setSelectedSections([]);
                        setSelectedClassIds([]);
                      }
                    }}
                />
                All Classes
              </label>
            </div>

            {!allClasses && (
              <>
                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">Grades</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {grades.map((grade) => {
                      const active = selectedGrades.includes(grade);
                      return (
                        <button
                          key={grade}
                          type="button"
                          onClick={() =>
                            setSelectedGrades((previous) =>
                              active ? previous.filter((item) => item !== grade) : [...previous, grade],
                            )
                          }
                          className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
                            active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          Grade {grade}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">Sections</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {sections.map((section) => {
                      const active = selectedSections.includes(section);
                      return (
                        <button
                          key={section}
                          type="button"
                          onClick={() =>
                            setSelectedSections((previous) =>
                              active ? previous.filter((item) => item !== section) : [...previous, section],
                            )
                          }
                          className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
                            active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          Section {section}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">Classes</p>
                    <button
                      type="button"
                      onClick={() => setSelectedClassIds(Array.from(new Set(visibleClasses.map((item) => item.id))))}
                      className="text-xs font-semibold text-blue-700"
                    >
                      Select visible
                    </button>
                  </div>
                  <div className="mt-3 max-h-[300px] space-y-2 overflow-y-auto pr-1">
                    {visibleClasses.map((item) => (
                      <label
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700"
                      >
                        <div>
                          <p className="font-semibold text-slate-900">{item.classLabel}</p>
                          <p className="text-xs text-slate-500">Grade {item.grade} • Section {item.section}</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={selectedClassIds.includes(item.id)}
                          onChange={(event) =>
                            setSelectedClassIds((previous) =>
                              event.target.checked
                                ? Array.from(new Set([...previous, item.id]))
                                : previous.filter((classId) => classId !== item.id),
                            )
                          }
                        />
                      </label>
                    ))}
                    {visibleClasses.length === 0 && (
                      <div className="rounded-2xl border border-dashed border-slate-200 px-4 py-5 text-sm text-slate-500">
                        No classes match the current grade or section filters.
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </section>

          <section className="rounded-[28px] bg-slate-900 p-6 text-white shadow-sm">
            <h2 className="text-lg font-bold">Dispatch Preview</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-200">
              <p>{selectedCountLabel}</p>
              <p>{recipientCountLabel}</p>
              <p>{activeTab === 'school_feed' ? 'School feed notices will carry the external post URL in the payload and message.' : 'Notices are sent as in-app parent notifications immediately after submission.'}</p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
