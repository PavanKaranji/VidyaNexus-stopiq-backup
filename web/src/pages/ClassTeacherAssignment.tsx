import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../auth/AuthProvider';
import {
  assignClassTeacher,
  assignTeacherClass,
  getBranchStaff,
  getPrincipalSetup,
  type ClassRecord,
  type StaffRecord,
} from '../services/schoolApi';
import { useSetupRefresh } from '../hooks/useSetupRefresh';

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

export default function ClassTeacherAssignment() {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const [classes, setClasses] = useState<ClassRecord[]>([]);
  const [staff, setStaff] = useState<StaffRecord[]>([]);
  const [savingClassId, setSavingClassId] = useState('');

  const loadData = useCallback(async () => {
    if (!user?.branchId) return;
    const [setup, branchStaff] = await Promise.all([
      getPrincipalSetup(user.branchId),
      getBranchStaff(user.branchId),
    ]);
    setClasses(setup.classes);
    setStaff(branchStaff.staffMembers);
  }, [user?.branchId]);

  useEffect(() => {
    void loadData().catch(console.error);
  }, [loadData]);

  useSetupRefresh(() => {
    void loadData();
  });

  const teachers = useMemo(
    () => staff.filter((member) => member.user.role === 'teacher'),
    [staff]
  );

  const assignedTeacherIds = useMemo(
    () => new Set(classes.map(c => c.classTeacherId).filter(Boolean)),
    [classes]
  );

  const assign = async (schoolClass: ClassRecord, teacherId: string) => {
    if (!user?.organizationId || !user.branchId) return;
    setSavingClassId(schoolClass.id);
    
    const selectedTeacher = teacherId ? teachers.find(t => t.user.id === teacherId) : null;
    setClasses(current => current.map(c => 
      c.id === schoolClass.id 
        ? { ...c, classTeacherId: teacherId || undefined, classTeacher: teacherId && selectedTeacher ? { id: teacherId, name: selectedTeacher.user.name, role: 'teacher' } : undefined }
        : c
    ));

    try {
      await assignClassTeacher(schoolClass.id, teacherId || null);
      if (teacherId) {
        try {
          await assignTeacherClass({
            organizationId: user.organizationId,
            branchId: user.branchId,
            teacherId,
            classId: schoolClass.id,
          });
        } catch (err: any) {
          if (!err?.message?.includes('ALREADY_EXISTS')) {
            throw err;
          }
        }
      }
      const remaining = classes.filter((item) => item.id !== schoolClass.id).some((item) => !item.classTeacherId);
      if (!remaining) navigate('/students/add');
    } catch (err) {
      console.error(err);
      void loadData(); // Revert on failure
    } finally {
      setSavingClassId('');
    }
  };

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div>
        <h1 style={{ margin: 0, color: '#1e293b', fontSize: 22, fontWeight: 800 }}>Class Teacher Assignment</h1>
        <p style={{ color: '#475569', fontSize: 13, fontWeight: 600 }}>
          Assign each class to a teacher. Non-teaching roles stay out of the class teacher workflow.
        </p>
      </div>

      <section style={{ ...cardStyle, padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', minWidth: 680, borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(148,163,184,0.15)' }}>
                {['Class', 'Current Class Teacher', 'Assign Teacher'].map((heading) => (
                  <th key={heading} style={{ padding: '14px 16px', textAlign: 'left', color: '#94a3b8', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {classes.map((schoolClass) => (
                <tr key={schoolClass.id} style={{ borderBottom: '1px solid rgba(148,163,184,0.08)' }}>
                  <td style={{ padding: '12px 16px', color: '#f8fafc', fontWeight: 800 }}>Grade {schoolClass.grade}-{schoolClass.section}</td>
                  <td style={{ padding: '12px 16px', color: schoolClass.classTeacher ? '#86efac' : '#fbbf24', fontSize: 13 }}>
                    {schoolClass.classTeacher?.name ?? 'Not assigned'}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <select
                      value={teachers.some((member) => member.user.id === schoolClass.classTeacherId) ? (schoolClass.classTeacherId ?? '') : ''}
                      onChange={(event) => assign(schoolClass, event.target.value)}
                      disabled={savingClassId === schoolClass.id || teachers.length === 0}
                      style={inputStyle}
                    >
                      <option value="">Select teacher</option>
                      {teachers
                        .filter(member => !assignedTeacherIds.has(member.user.id) || member.user.id === schoolClass.classTeacherId)
                        .map((member) => (
                        <option key={member.user.id} value={member.user.id}>
                          {member.user.name}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {classes.length === 0 && <p style={{ padding: 20, color: '#94a3b8', margin: 0 }}>Create classes before assigning class teachers.</p>}
        {classes.length > 0 && teachers.length === 0 && (
          <p style={{ padding: '0 20px 20px', color: '#fbbf24', margin: 0, fontSize: 12 }}>
            Create teacher accounts first. Non-teaching roles are intentionally excluded here.
          </p>
        )}
      </section>
    </div>
  );
}
