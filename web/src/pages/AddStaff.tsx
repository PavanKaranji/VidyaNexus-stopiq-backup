import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../auth/AuthProvider';
import {
  assignClassSubjectTeacher,
  assignClassTeacher,
  createStaffRecord,
  createTeacherSubject,
  createUser,
  getPrincipalSetup,
  getBranchStaff,
  getBranchSubjects,
  markUserPasswordSetupRequired,
  updateUser,
  type ClassSubjectRecord,
  type ClassRecord,
  type StaffRecord,
  requestStaffPasswordSetup,
} from '../services/schoolApi';
import { notifySetupChanged } from '../hooks/useSetupRefresh';
import {
  defaultDesignationForRole,
  normalizeIndianPhone,
} from '../features/staff/staffAccountUtils';

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 14px', borderRadius: 8,
  border: '1px solid rgba(148,163,184,0.2)',
  background: 'rgba(15,23,42,0.6)', color: '#f1f5f9', fontSize: 13,
  outline: 'none', boxSizing: 'border-box',
};

function normalizeSubjectName(value: string) {
  return value.trim().toLowerCase();
}

const teacherDesignations = [
  { value: 'Teacher', label: 'Teacher' },
  { value: 'Senior Teacher', label: 'Senior Teacher' },
  { value: 'Class Teacher', label: 'Class Teacher' },
] as const;

export default function AddStaff() {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [subjects, setSubjects] = useState<ClassSubjectRecord[]>([]);
  const [existingStaff, setExistingStaff] = useState<StaffRecord[]>([]);
  const [branchUsers, setBranchUsers] = useState<Array<{ id: string; name: string; email: string; phone?: string | null; role: string }>>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [createdSetupLink, setCreatedSetupLink] = useState('');
  const [setupEmailRequested, setSetupEmailRequested] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [subjectSearch, setSubjectSearch] = useState('');
  const [subjectDropdownOpen, setSubjectDropdownOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'teacher',
    designation: 'Teacher',
    isClassTeacher: false,
    classTeacherClassId: '',
    subjectNames: [] as string[],
    classIds: [] as string[],
  });

  const [allSubjectNames, setAllSubjectNames] = useState<string[]>([]);

  useEffect(() => {
    if (!user?.branchId) return;
    Promise.all([
      getPrincipalSetup(user.branchId),
      getBranchStaff(user.branchId),
      getBranchSubjects(user.branchId),
    ]).then(([data, staffData, subjectsData]) => {
      const activeYearId = data.academicYears.find(y => y.isActive)?.id;
      const activeClasses = activeYearId
        ? data.classes.filter(c => c.academicYearId === activeYearId)
        : data.classes;
      setClasses(activeClasses);
      setSubjects(data.classSubjects);
      setExistingStaff(staffData.staffMembers);
      setBranchUsers(staffData.users);

      // Build merged subject name list from BOTH sources
      const nameSet = new Set<string>();
      // 1. From branch-level subjects table
      for (const s of (subjectsData.subjects ?? [])) {
        nameSet.add(s.name.trim());
      }
      // 2. From class-level subjects (configured in Syllabus)
      const activeClassIds = new Set(activeClasses.map(c => c.id));
      for (const cs of data.classSubjects) {
        if (activeClassIds.size > 0 && !activeClassIds.has(cs.classId)) continue;
        if (cs.subjectName?.trim()) nameSet.add(cs.subjectName.trim());
      }
      setAllSubjectNames(Array.from(nameSet).sort((a, b) => a.localeCompare(b)));
    }).catch(console.error);
  }, [user?.branchId]);

  const toggle = (field: 'subjectNames' | 'classIds', value: string) => {
    setForm((current) => ({
      ...current,
      [field]: current[field].includes(value)
        ? current[field].filter((item) => item !== value)
        : [...current[field], value],
    }));
  };
  const setupLocked = classes.length === 0;
  const isClassTeacherDesignation = form.role === 'teacher' && form.designation === 'Class Teacher';
  const subjectOptions = allSubjectNames;
  const normalizedSubjectSearch = subjectSearch.trim().toLowerCase();
  const visibleSubjectNames = subjectOptions.filter((subjectName) =>
    !normalizedSubjectSearch || subjectName.toLowerCase().includes(normalizedSubjectSearch)
  );
  const selectedClassTeacherClass = classes.find((schoolClass) => schoolClass.id === form.classTeacherClassId);
  const canAssignTeachingLoad = form.role === 'teacher';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user?.branchId || !user?.organizationId) return;
    if (setupLocked) {
      setError('Complete Classes & Sections before creating staff.');
      return;
    }
    const phone = normalizeIndianPhone(form.phone);

    if (!/^\+91\d{10}$/.test(phone)) {
      setError('Enter a valid Indian phone number, for example +919876543210.');
      return;
    }
    if (form.role === 'teacher' && !teacherDesignations.some((item) => item.value === form.designation)) {
      setError('Choose a valid teacher designation.');
      return;
    }
    if (isClassTeacherDesignation && !form.classTeacherClassId) {
      setError('Select the exact class and section for this class teacher.');
      return;
    }
    if (isClassTeacherDesignation && selectedClassTeacherClass?.classTeacherId) {
      setError('This class already has a class teacher. Use Class Teacher Assignment if you want to change it.');
      return;
    }
    const normalizedEmail = form.email.trim().toLowerCase();
    const duplicatePhoneUser = branchUsers.find((member) => normalizeIndianPhone(member.phone ?? '') === phone);
    if (existingStaff.some((member) => member.user.email.trim().toLowerCase() === normalizedEmail)) {
      setError('A staff account with this email already exists.');
      return;
    }
    if (existingStaff.some((member) => normalizeIndianPhone(member.user.phone ?? '') === phone)) {
      setError('A staff account with this phone number already exists.');
      return;
    }
    if (duplicatePhoneUser && duplicatePhoneUser.role?.toLowerCase() !== 'parent') {
      setError(`This phone number is already assigned to ${duplicatePhoneUser.name || 'another active user'}.`);
      return;
    }
    if (
      !duplicatePhoneUser &&
      branchUsers.some((member) => member.email.trim().toLowerCase() === normalizedEmail)
    ) {
      setError('An active account with this email already exists.');
      return;
    }

    setSaving(true);
    setError('');
    setCreatedSetupLink('');
    setSetupEmailRequested(false);
    setSuccessMessage('');
    try {
      let staffUserId = duplicatePhoneUser?.id ?? '';
      const reusedParentAccount = Boolean(duplicatePhoneUser);
      if (duplicatePhoneUser) {
        await updateUser({
          userId: duplicatePhoneUser.id,
          name: form.name,
          phone,
          role: form.role,
        });
      } else {
        const result = await createUser({
          organizationId: user.organizationId,
          branchId: user.branchId,
          name: form.name,
          email: normalizedEmail,
          phone,
          role: form.role,
        });
        staffUserId = result.user_insert.id;
      }

      const designation = form.role === 'teacher'
        ? form.designation
        : defaultDesignationForRole(form.role);
      try {
        await createStaffRecord(staffUserId, designation, isClassTeacherDesignation);
      } catch (staffError: any) {
        if (!staffError?.message?.includes('ALREADY_EXISTS') && !staffError?.message?.includes('violates SQL unique constraint')) {
          throw staffError;
        }
      }
      if (!reusedParentAccount) {
        await markUserPasswordSetupRequired(staffUserId);
        const setup = await requestStaffPasswordSetup(normalizedEmail);
        setSetupEmailRequested(!setup.resetToken);
        if (setup.resetToken) {
          setCreatedSetupLink(`${window.location.origin}/login#setupToken=${encodeURIComponent(setup.resetToken)}`);
        }
      }

      if (isClassTeacherDesignation && form.classTeacherClassId) {
        await assignClassTeacher(form.classTeacherClassId, staffUserId);
      }
      const classSubjectsByClassAndName = new Map(
        subjects.map((subject) => [`${subject.classId}:${normalizeSubjectName(subject.subjectName)}`, subject])
      );
      if (canAssignTeachingLoad) {
        const assignedClassIds = new Set(form.classIds);
        for (const subjectName of form.subjectNames) {
          for (const classId of assignedClassIds) {
            const classSubject = classSubjectsByClassAndName.get(`${classId}:${normalizeSubjectName(subjectName)}`);
            if (!classSubject) continue;
            await assignClassSubjectTeacher(classSubject.id, staffUserId);
            await createTeacherSubject({
              teacherId: staffUserId,
              classId: classSubject.classId,
              classSubjectId: classSubject.id,
              subjectName: classSubject.subjectName,
            });
          }
        }
      }

      if (reusedParentAccount) {
        setSuccessMessage('Existing parent account linked as staff. They can sign in with their existing school account.');
      } else {
        setSuccessMessage('Staff account created. Password setup has been requested.');
      }
      notifySetupChanged();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to create staff');
    } finally { setSaving(false); }
  };

  return (
    <div style={{ maxWidth: 820 }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1e293b', marginBottom: 8 }}>Add Staff</h1>
      <p style={{ color: '#475569', fontSize: 13, fontWeight: 600, marginBottom: 24 }}>
        Staff accounts are created in Vidya Nexus and completed through the password setup flow.
      </p>

      {error && <div style={{ padding: '12px 16px', borderRadius: 10, background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5', fontSize: 13, marginBottom: 20 }}>{error}</div>}
      {setupLocked && <div style={{ padding: '12px 16px', borderRadius: 10, background: 'rgba(245,158,11,0.14)', border: '1px solid rgba(245,158,11,0.34)', color: '#fde68a', fontSize: 13, marginBottom: 20 }}>Complete Classes & Sections before creating staff.</div>}
      {setupEmailRequested && <p role="status">Password setup email requested. Ask the staff member to check their inbox.</p>}
      {createdSetupLink && (
        <div style={{ padding: '12px 16px', borderRadius: 10, background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', color: '#bbf7d0', fontSize: 13, marginBottom: 20 }}>
          Staff account created. Setup link: <strong>{createdSetupLink}</strong>
          <button onClick={() => navigate('/staff')} style={{ marginLeft: 12, border: 'none', background: 'transparent', color: '#bfdbfe', fontWeight: 800, cursor: 'pointer' }}>Back to Staff</button>
        </div>
      )}
      {successMessage && (
        <div style={{ padding: '12px 16px', borderRadius: 10, background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', color: '#bbf7d0', fontSize: 13, marginBottom: 20 }}>
          {successMessage}
          <button onClick={() => navigate('/staff')} style={{ marginLeft: 12, border: 'none', background: 'transparent', color: '#bfdbfe', fontWeight: 800, cursor: 'pointer' }}>Back to Staff</button>
        </div>
      )}

      <form onSubmit={handleSubmit} style={{
        background: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(10px)',
        borderRadius: 16, padding: 24,
        border: '1px solid rgba(99, 102, 241, 0.15)',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 16 }}>
          <label style={{ color: '#cbd5e1', fontSize: 12 }}>Full Name *<input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required style={{ ...inputStyle, marginTop: 4 }} /></label>
          <label style={{ color: '#cbd5e1', fontSize: 12 }}>Email for Login *<input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required style={{ ...inputStyle, marginTop: 4 }} /></label>
          <label style={{ color: '#cbd5e1', fontSize: 12 }}>Phone Number *<input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} required placeholder="+919876543210" style={{ ...inputStyle, marginTop: 4 }} /></label>
          <label style={{ color: '#cbd5e1', fontSize: 12 }}>Role *
            <select
              value={form.role}
              onChange={e => setForm(p => {
                const role = e.target.value;
                return {
                  ...p,
                  role,
                  designation:
                    role === 'teacher'
                      ? p.designation
                      : defaultDesignationForRole(role),
                  isClassTeacher: role === 'teacher' ? p.designation === 'Class Teacher' : false,
                  classTeacherClassId: role === 'teacher' ? p.classTeacherClassId : '',
                  subjectNames: role === 'teacher' ? p.subjectNames : [],
                  classIds: role === 'teacher' ? p.classIds : [],
                };
              })}
              style={{ ...inputStyle, marginTop: 4 }}
            >
              <option value="teacher">Teacher</option>
              <option value="principal">Principal</option>
              <option value="administrator">Administrator</option>
              <option value="accountant">Accountant</option>
            </select>
          </label>
          <label style={{ color: '#cbd5e1', fontSize: 12 }}>Designation *
            {form.role === 'teacher' ? (
              <select
                value={form.designation}
                onChange={e => setForm(p => ({
                  ...p,
                  designation: e.target.value,
                  isClassTeacher: e.target.value === 'Class Teacher',
                  classTeacherClassId: e.target.value === 'Class Teacher' ? p.classTeacherClassId : '',
                }))}
                required
                style={{ ...inputStyle, marginTop: 4 }}
              >
                {teacherDesignations.map((designation) => (
                  <option key={designation.value} value={designation.value}>{designation.label}</option>
                ))}
              </select>
            ) : (
              <input value={form.designation} readOnly required style={{ ...inputStyle, marginTop: 4, opacity: 0.75 }} />
            )}
          </label>
        </div>

        {form.role === 'teacher' && form.designation === 'Class Teacher' && (
          <label style={{ color: '#cbd5e1', fontSize: 12, display: 'block', marginBottom: 20 }}>Class & Section for Class Teacher *
            <select
              value={form.classTeacherClassId}
              onChange={e => {
                const classTeacherClassId = e.target.value;
                setForm(p => ({
                  ...p,
                  classTeacherClassId,
                }));
              }}
              required
              style={{ ...inputStyle, marginTop: 4 }}
            >
              <option value="">Select class-section</option>
              {classes.map((schoolClass) => (
                <option key={schoolClass.id} value={schoolClass.id} disabled={Boolean(schoolClass.classTeacherId)}>
                  Grade {schoolClass.grade}-{schoolClass.section}{schoolClass.classTeacherId ? ' - already assigned' : ''}
                </option>
              ))}
            </select>
            <span style={{ display: 'block', marginTop: 6, color: '#93c5fd', fontSize: 12 }}>
              Class Teacher gets full classroom CRUD only for this selected class-section.
            </span>
          </label>
        )}

        {form.role !== 'teacher' && (
          <div style={{ marginBottom: 20, padding: '10px 12px', borderRadius: 10, background: 'rgba(37,99,235,0.14)', color: '#bfdbfe', fontSize: 12 }}>
            Non-teaching roles are created without class teacher assignment or teaching-load setup on this screen.
          </div>
        )}

        {canAssignTeachingLoad ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20, marginBottom: 24 }}>
          <section>
            <p style={{ color: '#f8fafc', fontWeight: 800, margin: '0 0 4px' }}>Assigned Subjects</p>
            <p style={{ color: '#94a3b8', fontSize: 12, margin: '0 0 10px' }}>Optional. Select subjects by name. Classes are assigned separately below.</p>
            <div style={{ position: 'relative' }}>
              <input
                value={subjectSearch}
                onChange={(event) => {
                  setSubjectSearch(event.target.value);
                  setSubjectDropdownOpen(true);
                }}
                onFocus={() => setSubjectDropdownOpen(true)}
                placeholder="Search subjects, e.g. Mathematics"
                style={inputStyle}
              />
              {form.subjectNames.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                  {form.subjectNames.map((subjectName) => (
                    <button
                      key={subjectName}
                      type="button"
                      onClick={() => toggle('subjectNames', subjectName)}
                      style={chipStyle(true)}
                    >
                      {subjectName} ×
                    </button>
                  ))}
                </div>
              )}
              {subjectDropdownOpen && (
                <div style={{
                  position: 'absolute',
                  zIndex: 20,
                  top: 'calc(100% + 6px)',
                  left: 0,
                  right: 0,
                  maxHeight: 260,
                  overflowY: 'auto',
                  borderRadius: 12,
                  border: '1px solid rgba(148,163,184,0.22)',
                  background: 'rgba(15,23,42,0.98)',
                  boxShadow: '0 18px 50px rgba(2,6,23,0.45)',
                  padding: 8,
                }}>
                  {visibleSubjectNames.length === 0 ? (
                    <p style={{ color: '#fbbf24', fontSize: 12, margin: 8 }}>
                      {subjects.length === 0 ? 'No subjects configured yet. You can still create staff and assign subjects later.' : 'No subjects found.'}
                    </p>
                  ) : visibleSubjectNames.map((subjectName) => {
                    const selected = form.subjectNames.includes(subjectName);
                    return (
                      <button
                        key={subjectName}
                        type="button"
                        onClick={() => toggle('subjectNames', subjectName)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                          padding: '10px 11px',
                          borderRadius: 10,
                          border: 'none',
                          background: selected ? 'rgba(37,99,235,0.20)' : 'transparent',
                          color: selected ? '#bfdbfe' : '#cbd5e1',
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <span>{subjectName}</span>
                        <span style={{ color: selected ? '#93c5fd' : '#64748b', fontSize: 12 }}>{selected ? 'Selected' : 'Select'}</span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setSubjectDropdownOpen(false)}
                    style={{ ...chipStyle(false), marginTop: 6 }}
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </section>
          <section>
            <p style={{ color: '#f8fafc', fontWeight: 800, margin: '0 0 10px' }}>Assigned Classes</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {classes.map((schoolClass) => {
                const classTeacherOwner = form.classTeacherClassId === schoolClass.id;
                const assigned = form.classIds.includes(schoolClass.id);
                return (
                  <button
                    type="button"
                    key={schoolClass.id}
                    onClick={() => toggle('classIds', schoolClass.id)}
                    style={chipStyle(assigned)}
                  >
                    G{schoolClass.grade}-{schoolClass.section}{classTeacherOwner ? ' · class teacher only unless selected' : ''}
                  </button>
                );
              })}
              {classes.length === 0 && <span style={{ color: '#fbbf24', fontSize: 12 }}>Create classes first.</span>}
            </div>
          </section>
          </div>
        ) : (
          <div style={{ marginBottom: 24, padding: '12px 14px', borderRadius: 12, background: 'rgba(14,165,233,0.12)', border: '1px solid rgba(14,165,233,0.24)', color: '#bae6fd', fontSize: 12 }}>
            {form.role === 'administrator'
              ? 'Administrator is a web operational role. Teaching subject and class allocations are intentionally hidden.'
              : 'Accountant accounts are created without teaching allocations.'}
          </div>
        )}

        <div style={{ display: 'flex', gap: 12 }}>
          <button type="submit" disabled={saving || setupLocked} style={{
            padding: '10px 24px', borderRadius: 10, border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            color: '#fff', fontWeight: 600, fontSize: 13,
          }}>
            {saving ? 'Creating account + staff...' : 'Create Staff'}
          </button>
          <button type="button" onClick={() => navigate('/staff')} style={{
            padding: '10px 24px', borderRadius: 10, border: '1px solid rgba(148,163,184,0.3)',
            background: 'transparent', color: '#94a3b8', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

function chipStyle(selected: boolean): React.CSSProperties {
  return {
    borderRadius: 999,
    border: selected ? '1px solid #60a5fa' : '1px solid rgba(148,163,184,0.22)',
    background: selected ? 'rgba(37,99,235,0.22)' : 'rgba(15,23,42,0.65)',
    color: selected ? '#bfdbfe' : '#94a3b8',
    padding: '7px 11px',
    fontSize: 12,
    fontWeight: 800,
    cursor: 'pointer',
  };
}
