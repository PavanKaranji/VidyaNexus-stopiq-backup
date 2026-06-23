import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { useAuthContext } from '../auth/AuthProvider';
import { createClass, deleteClass, getPrincipalSetup, type AcademicYearRecord, type ClassRecord } from '../services/dataconnect';
import { notifySetupChanged, useSetupRefresh } from '../hooks/useSetupRefresh';

const GRADES = Array.from({ length: 10 }, (_, index) => index + 1);
const SECTIONS = ['A', 'B', 'C', 'D', 'E'];
const DEFAULT_SECTIONS_BY_GRADE = Object.fromEntries(GRADES.map((value) => [value, ['A']])) as Record<number, string[]>;

function sectionsFromConfiguredClasses(classes: ClassRecord[]) {
  if (classes.length === 0) return DEFAULT_SECTIONS_BY_GRADE;
  const next = Object.fromEntries(GRADES.map((value) => [value, []])) as Record<number, string[]>;
  classes.forEach((schoolClass) => {
    if (!GRADES.includes(schoolClass.grade) || !SECTIONS.includes(schoolClass.section)) return;
    next[schoolClass.grade] = [...new Set([...(next[schoolClass.grade] ?? []), schoolClass.section])]
      .sort((a, b) => SECTIONS.indexOf(a) - SECTIONS.indexOf(b));
  });
  return next;
}

const cardStyle: React.CSSProperties = {
  background: 'rgba(30, 41, 59, 0.72)',
  borderRadius: 18,
  padding: 20,
  border: '1px solid rgba(99, 102, 241, 0.16)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 10,
  border: '1px solid rgba(148,163,184,0.2)',
  background: 'rgba(15,23,42,0.65)',
  color: '#f8fafc',
  fontSize: 13,
  outline: 'none',
  boxSizing: 'border-box',
};

export default function ClassSectionSetup() {
  const { user } = useAuthContext();
  const [years, setYears] = useState<AcademicYearRecord[]>([]);
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [academicYearId, setAcademicYearId] = useState('');
  const [sectionsByGrade, setSectionsByGrade] = useState<Record<number, string[]>>(DEFAULT_SECTIONS_BY_GRADE);
  const [saving, setSaving] = useState(false);
  const [deletingClassId, setDeletingClassId] = useState('');
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    if (!user?.branchId) return;
    const data = await getPrincipalSetup(user.branchId);
    setYears(data.academicYears);
    setClasses(data.classes);
    setAcademicYearId((current) => current || data.academicYears.find((year) => year.isActive)?.id || data.academicYears[0]?.id || '');
  }, [user?.branchId]);

  useEffect(() => {
    void loadData().catch(console.error);
  }, [loadData]);

  useSetupRefresh(() => {
    void loadData();
  });

  const selectedYearClasses = useMemo(
    () => classes.filter((schoolClass) => schoolClass.academicYearId === academicYearId),
    [academicYearId, classes]
  );

  useEffect(() => {
    setSectionsByGrade(sectionsFromConfiguredClasses(selectedYearClasses));
  }, [selectedYearClasses]);

  const selectedCombinations = useMemo(
    () => GRADES.flatMap((selectedGrade) =>
      (sectionsByGrade[selectedGrade] ?? []).map((section) => ({
        grade: selectedGrade,
        section,
        label: `Grade ${selectedGrade}-${section}`,
      }))
    ),
    [sectionsByGrade]
  );

  const duplicatePreview = selectedCombinations.filter((item) =>
    selectedYearClasses.some((schoolClass) => schoolClass.grade === item.grade && schoolClass.section === item.section)
  );

  const newCombinations = selectedCombinations.filter((item) =>
    !selectedYearClasses.some((schoolClass) => schoolClass.grade === item.grade && schoolClass.section === item.section)
  );
  
  const removedClasses = selectedYearClasses.filter((schoolClass) =>
    !selectedCombinations.some((item) => item.grade === schoolClass.grade && item.section === schoolClass.section)
  );

  const hasConfiguredClasses = selectedYearClasses.length > 0;
  const hasPendingNewCombinations = newCombinations.length > 0;
  const hasPendingRemovedClasses = removedClasses.length > 0;
  const hasChanges = hasPendingNewCombinations || hasPendingRemovedClasses;
  const canContinue = hasConfiguredClasses && !hasChanges;

  const duplicateClassIds = useMemo(() => {
    const seen = new Set<string>();
    const duplicates = new Set<string>();
    selectedYearClasses
      .slice()
      .sort((a, b) => a.grade - b.grade || a.section.localeCompare(b.section) || a.id.localeCompare(b.id))
      .forEach((schoolClass) => {
        const key = `${schoolClass.grade}-${schoolClass.section}`;
        if (seen.has(key)) duplicates.add(schoolClass.id);
        seen.add(key);
      });
    return duplicates;
  }, [selectedYearClasses]);

  const toggleSection = (selectedGrade: number, section: string) => {
    setSectionsByGrade((current) => {
      const currentSections = current[selectedGrade] ?? [];
      const nextSections = currentSections.includes(section)
        ? currentSections.filter((item) => item !== section)
        : [...currentSections, section];
      return {
        ...current,
        [selectedGrade]: nextSections
          .filter((item, index, items) => items.indexOf(item) === index && SECTIONS.includes(item))
          .sort((a, b) => SECTIONS.indexOf(a) - SECTIONS.indexOf(b)),
      };
    });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!user?.organizationId || !user.branchId || !academicYearId) {
      setError('Create an active academic year before configuring classes.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      if (!hasChanges && hasConfiguredClasses) {
        return;
      }
      if (!hasChanges) {
        setError('No changes detected.');
        return;
      }
      const createdClasses: ClassRecord[] = [];
      for (const combination of newCombinations) {
        const result = await createClass({
          organizationId: user.organizationId,
          branchId: user.branchId,
          academicYearId,
          grade: combination.grade,
          section: combination.section,
        });
        createdClasses.push({
          id: result.class_insert.id,
          grade: combination.grade,
          section: combination.section,
          academicYearId,
          classTeacherId: null,
        });
      }
      for (const schoolClass of removedClasses) {
        await deleteClass(schoolClass.id);
      }

      setClasses((currentClasses) => {
        const byKey = new Map(currentClasses.map((schoolClass) => [
          `${schoolClass.academicYearId}-${schoolClass.grade}-${schoolClass.section}`,
          schoolClass,
        ]));
        
        // Remove deleted
        removedClasses.forEach(rc => {
          byKey.delete(`${rc.academicYearId}-${rc.grade}-${rc.section}`);
        });

        // Add created
        createdClasses.forEach((schoolClass) => {
          byKey.set(`${schoolClass.academicYearId}-${schoolClass.grade}-${schoolClass.section}`, schoolClass);
        });

        return Array.from(byKey.values()).sort((a, b) =>
          a.academicYearId.localeCompare(b.academicYearId) || a.grade - b.grade || a.section.localeCompare(b.section)
        );
      });
      
      // Delay to prevent browser GET cache from reverting UI
      window.setTimeout(() => notifySetupChanged(), 1500);
    } catch (err: any) {
      console.error(err);
      if (err?.message?.includes('foreign key') || err?.message?.includes('violates foreign key')) {
        setError('Cannot remove a class that already has students, subjects, or timetable assigned.');
      } else {
        setError('Could not save class combinations. Please try again.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteDuplicateClass = async (schoolClass: ClassRecord) => {
    const label = `Grade ${schoolClass.grade}-${schoolClass.section}`;
    if (!duplicateClassIds.has(schoolClass.id)) {
      setError(`${label} is not marked as a duplicate. Only duplicate classes can be deleted from this screen.`);
      return;
    }
    if (!window.confirm(`Delete duplicate ${label}? This should only be used for accidental duplicate class setup.`)) {
      return;
    }

    setDeletingClassId(schoolClass.id);
    setError('');
    try {
      await deleteClass(schoolClass.id);
      setClasses((current) => current.filter((item) => item.id !== schoolClass.id));
      notifySetupChanged();
    } catch (err) {
      console.error(err);
      setError('Could not delete this duplicate class. If you see a Data Connect 404, deploy the updated connector that includes DeleteClass.');
    } finally {
      setDeletingClassId('');
    }
  };

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div>
        <h1 style={{ margin: 0, color: '#1e293b', fontSize: 26, fontWeight: 800 }}>Classes & Sections</h1>
        <p style={{ color: '#475569', fontSize: 13, fontWeight: 600 }}>
          Review Grade 1-10, keep Section A by default, and add sections up to E where needed.
        </p>
      </div>

      {error && <div style={{ ...cardStyle, color: '#fecaca', borderColor: 'rgba(248,113,113,0.35)' }}>{error}</div>}

      <section style={cardStyle}>
        <h2 style={{ margin: '0 0 12px', color: '#f8fafc', fontSize: 18 }}>Configured Classes</h2>
        {selectedYearClasses.length === 0 ? (
          <p style={{ color: '#94a3b8', margin: 0 }}>No classes configured for this academic year. Section A is selected by default below.</p>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {selectedYearClasses.map((schoolClass) => (
              <span
                key={schoolClass.id}
                style={{
                  borderRadius: 999,
                  background: duplicateClassIds.has(schoolClass.id) ? 'rgba(239,68,68,0.16)' : 'rgba(37,99,235,0.18)',
                  color: duplicateClassIds.has(schoolClass.id) ? '#fecaca' : '#bfdbfe',
                  padding: '7px 9px 7px 11px',
                  fontSize: 12,
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                Grade {schoolClass.grade}-{schoolClass.section}
                {duplicateClassIds.has(schoolClass.id) && (
                  <button
                    type="button"
                    disabled={deletingClassId === schoolClass.id}
                    onClick={() => handleDeleteDuplicateClass(schoolClass)}
                    style={{
                      border: '1px solid rgba(248,113,113,0.38)',
                      background: 'rgba(127,29,29,0.34)',
                      color: '#fecaca',
                      borderRadius: 999,
                      padding: '3px 8px',
                      fontSize: 11,
                      fontWeight: 900,
                      cursor: 'pointer',
                    }}
                  >
                    {deletingClassId === schoolClass.id ? 'Deleting' : 'Delete duplicate'}
                  </button>
                )}
              </span>
            ))}
          </div>
        )}
      </section>

      <form onSubmit={handleSubmit} style={{ ...cardStyle, display: 'grid', gap: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          <label style={{ color: '#cbd5e1', fontSize: 12, fontWeight: 800 }}>
            Academic Year
            <select value={academicYearId} onChange={(event) => setAcademicYearId(event.target.value)} required style={{ ...inputStyle, marginTop: 8 }}>
              <option value="">Select academic year</option>
              {years.map((year) => <option key={year.id} value={year.id}>{year.name}{year.isActive ? ' (Active)' : ''}</option>)}
            </select>
          </label>
          <div style={{ borderRadius: 14, border: '1px solid rgba(148,163,184,0.14)', padding: 14, color: '#94a3b8', fontSize: 13 }}>
            <strong style={{ color: '#e2e8f0' }}>{selectedCombinations.length}</strong> selected combinations.
            <br />
            Section A is preselected for all grades. Select B-E only for grades that need extra sections.
          </div>
        </div>

        <div style={{ display: 'grid', gap: 10 }}>
          <p style={{ margin: 0, color: '#cbd5e1', fontSize: 12, fontWeight: 800 }}>Class Preview</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
            {GRADES.map((selectedGrade) => {
              const selectedSections = sectionsByGrade[selectedGrade] ?? [];
              return (
                <div key={selectedGrade} style={{ borderRadius: 14, border: '1px solid rgba(148,163,184,0.14)', padding: 12, background: 'rgba(15,23,42,0.34)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <p style={{ margin: 0, color: '#f8fafc', fontWeight: 900 }}>Grade {selectedGrade}</p>
                    <span style={{ color: selectedSections.length ? '#bfdbfe' : '#fbbf24', fontSize: 12, fontWeight: 800 }}>
                      {selectedSections.length ? `${selectedSections.length} section${selectedSections.length === 1 ? '' : 's'}` : 'No section'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {SECTIONS.map((section) => {
                      const selected = selectedSections.includes(section);
                      const duplicate = selectedYearClasses.some((schoolClass) => schoolClass.grade === selectedGrade && schoolClass.section === section);
                      return (
                        <button
                          type="button"
                          key={section}
                          onClick={() => toggleSection(selectedGrade, section)}
                          style={{
                            minWidth: 38,
                            height: 34,
                            borderRadius: 10,
                            border: selected ? '1px solid #60a5fa' : '1px solid rgba(148,163,184,0.22)',
                            background: selected ? 'rgba(37,99,235,0.22)' : 'rgba(15,23,42,0.65)',
                            color: selected ? '#bfdbfe' : '#94a3b8',
                            fontWeight: 800,
                            cursor: 'pointer',
                            position: 'relative',
                          }}
                          title={duplicate ? `Grade ${selectedGrade}-${section} already exists and will be skipped if selected.` : undefined}
                        >
                          {section}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p style={{ margin: 0, color: '#94a3b8', fontSize: 13 }}>
          {hasChanges
            ? `Unsaved Changes: ${newCombinations.length > 0 ? `Adding ${newCombinations.map((item) => item.label).join(', ')}. ` : ''}${removedClasses.length > 0 ? `Removing ${removedClasses.map((c) => `Grade ${c.grade}-${c.section}`).join(', ')}.` : ''}`
            : hasConfiguredClasses
              ? 'All selected class-section combinations are already saved. Modify the selections to make changes.'
              : 'No class sections selected.'}
        </p>
        {duplicatePreview.length > 0 && (
          <p style={{ margin: 0, color: '#fde68a', fontSize: 13 }}>
            Already configured and will be skipped: {duplicatePreview.map((item) => item.label).join(', ')}
          </p>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <button disabled={saving || (!hasChanges && !canContinue)} style={{
            justifySelf: 'start',
            padding: '10px 16px',
            borderRadius: 12,
            border: 'none',
            background: hasChanges ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'linear-gradient(135deg, #2563eb, #4f46e5)',
            color: '#fff',
            fontWeight: 800,
            cursor: saving || (!hasChanges && !canContinue) ? 'not-allowed' : 'pointer',
            opacity: saving || (!hasChanges && !canContinue) ? 0.65 : 1,
            transition: 'background 0.2s',
          }}>
            {saving ? 'Saving...' : hasChanges ? 'Save Changes' : 'Saved'}
          </button>
        </div>
      </form>

    </div>
  );
}
