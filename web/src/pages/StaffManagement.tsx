import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import * as XLSX from 'xlsx';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../auth/AuthProvider';
import LoadingOverlay from '../components/LoadingOverlay';
import {
  createStaffRecord,
  createSubject,
  createUser,
  getBranchStaff,
  markUserPasswordSetupRequired,
  updateUser,
  updateStaffRecord,
  deactivateUser,
  getBranchSubjects,
  getPrincipalSetup,
  assignTeacherSubject,
  removeTeacherSubject,
  type StaffRecord,
} from '../services/dataconnect';
import { notifySetupChanged, useSetupRefresh } from '../hooks/useSetupRefresh';
import {
  createFirebaseStaffAccount,
  defaultDesignationForRole,
  normalizeIndianPhone,
  temporaryPassword,
} from '../features/staff/staffAccountUtils';

// ── Design tokens ──
const T = {
  primary: '#1E3A8A',
  primaryLight: '#3B5BDB',
  bg: '#F5F7FB',
  cardBg: '#FFFFFF',
  textStrong: '#1F2937',
  textMuted: '#6B7280',
  border: '#E5E7EB',
  success: '#22C55E',
  danger: '#EF4444',
  radius: 16,
} as const;

const STAFF_ROLES = ['teacher', 'principal', 'accountant', 'administrator'] as const;
type RoleFilter = 'all' | typeof STAFF_ROLES[number];

const ROLE_LABELS: Record<string, string> = {
  all: 'All',
  teacher: 'Teachers',
  principal: 'Principals',
  accountant: 'Accountants',
  administrator: 'Administrators',
};

const ROLE_CHIP_COLORS: Record<string, { bg: string; text: string }> = {
  teacher: { bg: 'rgba(30,58,138,0.08)', text: '#3B5BDB' },
  principal: { bg: 'rgba(124,58,237,0.08)', text: '#7C3AED' },
  accountant: { bg: 'rgba(234,88,12,0.08)', text: '#EA580C' },
  administrator: { bg: 'rgba(13,148,136,0.08)', text: '#0D9488' },
};

const EDITABLE_ROLES = ['teacher', 'accountant', 'administrator'] as const;

// Who can do staff CRUD
const CRUD_ROLES = new Set(['platform_admin', 'administrator', 'principal', 'accountant']);
// Accountant cannot change roles
const CAN_CHANGE_ROLE_ROLES = new Set(['platform_admin', 'administrator', 'principal']);

// Merged display record
type DisplayStaffRecord = {
  id: string;
  staffRecordId?: string;
  userId: string;
  designation: string;
  isClassTeacher: boolean;
  user: { 
    id: string; 
    name: string; 
    email: string; 
    phone?: string | null; 
    role: string;
    teacherSubjectAssignments_on_teacher?: TeacherSubjectAssignmentView[];
  };
};

type TeacherSubjectAssignmentView = {
  id?: string;
  subjectId: string;
  subject: { id: string; name: string };
};

type EditForm = {
  name: string;
  phone: string;
  role: string;
  designation: string;
  isClassTeacher: boolean;
  subjectId?: string;
  removedSubjectIds: string[];
};

function normalizeUploadCell(value: unknown): string {
  if (value === undefined || value === null) return '';
  return String(value).trim();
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

function normalizeUploadedStaffRole(value: string) {
  const normalized = value.trim().toLowerCase();
  if (STAFF_ROLES.includes(normalized as (typeof STAFF_ROLES)[number])) {
    return normalized;
  }
  return '';
}

function normalizeSubjectName(value: string | null | undefined) {
  return String(value ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
}

const STAFF_PHONE_PATTERN = /^\+91\d{10}$/;

function staffPhoneError(phone: string) {
  if (!phone) return 'Phone number is required for staff login.';
  if (!STAFF_PHONE_PATTERN.test(phone)) {
    return 'Enter a valid Indian phone number, for example +919876543210.';
  }
  return '';
}

function friendlyStaffUpdateError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error ?? '');
  if (
    message.includes('users_phone_uidx') ||
    message.includes('ALREADY_EXISTS') ||
    message.includes('violates SQL unique constraint')
  ) {
    return 'This phone number is already used by another active account. Use a different staff phone number.';
  }
  return message || 'Update failed.';
}

function dedupeTeacherSubjectAssignments(
  assignments: TeacherSubjectAssignmentView[] | null | undefined,
) {
  const bySubjectId = new Map<string, TeacherSubjectAssignmentView>();
  for (const assignment of assignments ?? []) {
    const subjectId = String(assignment.subjectId ?? '').trim();
    if (!subjectId || bySubjectId.has(subjectId)) continue;
    bySubjectId.set(subjectId, assignment);
  }
  return Array.from(bySubjectId.values()).sort((left, right) =>
    (left.subject?.name ?? '').localeCompare(right.subject?.name ?? ''),
  );
}

function downloadStaffTemplate() {
  const workbook = XLSX.utils.book_new();
  const rows = [
    { Name: 'Meera Rao', Email: 'meera.rao@example.com', Phone: '9876543210', Role: 'teacher', Designation: 'Teacher' },
    { Name: 'Kiran Das', Email: 'kiran.das@example.com', Phone: '9123456789', Role: 'administrator', Designation: 'Administrator' },
  ];
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(rows), 'Staff');
  XLSX.writeFile(workbook, 'staff-bulk-upload-template.xlsx');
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

export default function StaffManagement() {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const currentRole = user?.role?.toLowerCase() ?? '';
  const canCrud = CRUD_ROLES.has(currentRole);
  const canChangeRole = CAN_CHANGE_ROLE_ROLES.has(currentRole);

  const [staff, setStaff] = useState<StaffRecord[]>([]);
  const [allUsers, setAllUsers] = useState<Array<{
    id: string; firebaseUid: string; name: string; email: string; phone?: string | null; role: string; branchId?: string;
    teacherSubjectAssignments_on_teacher?: TeacherSubjectAssignmentView[];
  }>>([]);
  const [subjects, setSubjects] = useState<Array<{id: string; name: string}>>([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [bulkUploadSaving, setBulkUploadSaving] = useState(false);
  const [bulkUploadMessage, setBulkUploadMessage] = useState('');
  const [bulkUploadMessageType, setBulkUploadMessageType] = useState<'success' | 'error' | 'warning'>('success');
  const bulkUploadInputRef = useRef<HTMLInputElement | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 20;

  // Edit state
  const [editTarget, setEditTarget] = useState<DisplayStaffRecord | null>(null);
  const [editForm, setEditForm] = useState<EditForm>({ name: '', phone: '', role: '', designation: '', isClassTeacher: false, removedSubjectIds: [] });
  const [editSaving, setEditSaving] = useState(false);
  const [editError, setEditError] = useState('');
  const [editSuccess, setEditSuccess] = useState('');

  // Delete state
  const [deleteTarget, setDeleteTarget] = useState<DisplayStaffRecord | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Toast
  const [toast, setToast] = useState('');

  const fetchData = useCallback(async (silent = false) => {
    const branchId = user?.branchId;
    if (!silent) setLoading(true);
    if (!branchId) {
      setStaff([]);
      setAllUsers([]);
      setLoading(false);
      return;
    }
    try {
      const [staffData, subjectsData, setupData] = await Promise.all([
        getBranchStaff(branchId),
        getBranchSubjects(branchId),
        getPrincipalSetup(branchId)
      ]);
      setStaff(staffData.staff ?? []);
      setAllUsers((staffData as any).users ?? []);
      
      const activeYearId = setupData.academicYears.find(y => y.isActive)?.id;

      // Build a unified subject list
      // IMPORTANT: Only use IDs from the `subjects` table (master catalogue).
      // The `assignTeacherSubject` mutation requires a real Subject FK.
      const subjectMap = new Map<string, { id: string; name: string }>();

      // Add all branch-level subjects (these have valid Subject.id)
      for (const s of (subjectsData.subjects ?? [])) {
        subjectMap.set(normalizeSubjectName(s.name), { id: s.id, name: s.name });
      }

      // For class-level subjects not in the master catalogue, we still show them
      // but use a placeholder ID prefix so we can detect them during assignment
      if (activeYearId) {
        const activeClassIds = new Set(
          setupData.classes
            .filter(c => c.academicYearId === activeYearId)
            .map(c => c.id)
        );
        for (const cs of setupData.classSubjects) {
          if (!activeClassIds.has(cs.classId)) continue;
          const key = normalizeSubjectName(cs.subjectName);
          if (!subjectMap.has(key)) {
            // These subjects don't have a Subject table record yet.
            // We still show them but mark the ID so we know they can't be assigned via FK.
            subjectMap.set(key, { id: `class_subject:${cs.id}`, name: cs.subjectName });
          }
        }
      }

      const mergedSubjects = Array.from(subjectMap.values()).sort((a, b) => a.name.localeCompare(b.name));
      setSubjects(mergedSubjects);
    } catch (e) { console.error(e); }
    finally { if (!silent) setLoading(false); }
  }, [user?.branchId]);

  const clearToastSoon = () => {
    window.setTimeout(() => setToast(''), 3000);
  };

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  useSetupRefresh(() => {
    void fetchData(true);
  });

  const combined = useMemo<DisplayStaffRecord[]>(() => {
    const staffUserIds = new Set(staff.map((entry) => entry.userId ?? (entry as any).user?.id));
    const staffRolesSet = new Set<string>(STAFF_ROLES);

    const usersWithoutStaffRecord: DisplayStaffRecord[] = allUsers
      .filter((entry) => !staffUserIds.has(entry.id) && staffRolesSet.has(entry.role?.toLowerCase()))
      .map((entry) => ({
        id: entry.id,
        userId: entry.id,
        designation: entry.role === 'teacher' ? 'Teacher' : entry.role,
        isClassTeacher: false,
        user: { 
          id: entry.id, 
          name: entry.name, 
          email: entry.email, 
          phone: entry.phone, 
          role: entry.role,
          teacherSubjectAssignments_on_teacher: dedupeTeacherSubjectAssignments(entry.teacherSubjectAssignments_on_teacher)
        },
      }));

    const staffWithIds: DisplayStaffRecord[] = staff.map((entry) => {
      const fullUser = allUsers.find(u => u.id === (entry.userId ?? entry.user?.id));
      return {
        id: entry.id,
        staffRecordId: entry.id,
        userId: entry.userId ?? entry.user?.id,
        designation: entry.designation,
        isClassTeacher: entry.isClassTeacher,
        user: {
          ...entry.user,
          teacherSubjectAssignments_on_teacher: dedupeTeacherSubjectAssignments(fullUser?.teacherSubjectAssignments_on_teacher),
        } as any,
      };
    });

    return [...staffWithIds, ...usersWithoutStaffRecord].sort((left, right) =>
      left.user.name.localeCompare(right.user.name) || left.user.email.localeCompare(right.user.email),
    );
  }, [allUsers, staff]);


  const filtered = useMemo(
    () => (roleFilter === 'all'
      ? combined
      : combined.filter((entry) => entry.user.role?.toLowerCase() === roleFilter)),
    [combined, roleFilter],
  );

  const roleCounts = useMemo(
    () => combined.reduce<Record<string, number>>((acc, entry) => {
      const role = entry.user.role?.toLowerCase() ?? 'unknown';
      acc[role] = (acc[role] ?? 0) + 1;
      return acc;
    }, {}),
    [combined],
  );

  const availableFilters: RoleFilter[] = useMemo(
    () => ['all', ...STAFF_ROLES.filter((role) => (roleCounts[role] ?? 0) > 0)],
    [roleCounts],
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [roleFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));

  useEffect(() => {
    setCurrentPage((page) => Math.min(page, totalPages));
  }, [totalPages]);

  const paginatedStaff = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filtered.slice(startIndex, startIndex + rowsPerPage);
  }, [currentPage, filtered]);

  const showingFrom = filtered.length === 0 ? 0 : ((currentPage - 1) * rowsPerPage) + 1;
  const showingTo = Math.min(currentPage * rowsPerPage, filtered.length);

  // Principal protection
  const isPrincipalRecord = (s: DisplayStaffRecord) => s.user.role?.toLowerCase() === 'principal';

  // Open edit modal with pre-filled data
  const openEdit = (s: DisplayStaffRecord) => {
    setEditTarget(s);
    setEditForm({
      name: s.user.name,
      phone: normalizeIndianPhone(s.user.phone ?? ''),
      role: s.user.role,
      designation: s.designation,
      isClassTeacher: s.isClassTeacher,
      removedSubjectIds: [],
    });
    setEditError('');
    setEditSuccess('');
  };

  // Detect if edit form has any changes compared to the original
  const editHasChanges = editTarget ? (
    editForm.name.trim() !== editTarget.user.name ||
    normalizeIndianPhone(editForm.phone) !== normalizeIndianPhone(editTarget.user.phone ?? '') ||
    editForm.role !== editTarget.user.role ||
    editForm.designation.trim() !== (editTarget.designation || '') ||
    editForm.isClassTeacher !== editTarget.isClassTeacher ||
    !!editForm.subjectId ||
    editForm.removedSubjectIds.length > 0
  ) : false;

  const handleBulkUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !user?.branchId || !user?.organizationId) return;

    setBulkUploadSaving(true);
    setBulkUploadMessage('');
    try {
      const rows = await readSpreadsheetRows(file);
      if (rows.length === 0) {
        throw new Error('The uploaded staff sheet is empty. Download the sample template and add at least one row.');
      }

      const existingEmails = new Set(combined.map((entry) => entry.user.email.trim().toLowerCase()));
      const existingPhones = new Set(combined.map((entry) => normalizeIndianPhone(entry.user.phone ?? '')));
      const fileEmails = new Set<string>();
      const filePhones = new Set<string>();
      const errors: string[] = [];

      const preparedRowsWithNulls = rows.map((row, index) => {
        const getValue = createUploadRowAccessor(row);
        const rowNumber = index + 2;
        const name = normalizeUploadCell(getValue('Name', 'FullName'));
        const email = normalizeUploadCell(getValue('Email', 'EmailAddress')).toLowerCase();
        const phone = normalizeIndianPhone(normalizeUploadCell(getValue('Phone', 'PhoneNumber', 'Mobile', 'Contact')));
        const role = normalizeUploadedStaffRole(normalizeUploadCell(getValue('Role', 'StaffRole') || 'teacher'));
        const designation = normalizeUploadCell(getValue('Designation', 'Title')) || defaultDesignationForRole(role);

        const rowErrors: string[] = [];

        if (!name) rowErrors.push(`Row ${rowNumber}: Name is required.`);
        if (!email) rowErrors.push(`Row ${rowNumber}: Email is required.`);
        if (!/^\S+@\S+\.\S+$/.test(email)) rowErrors.push(`Row ${rowNumber}: enter a valid email address.`);
        if (!phone) rowErrors.push(`Row ${rowNumber}: Phone number is required.`);
        else if (!/^\+91\d{10}$/.test(phone)) rowErrors.push(`Row ${rowNumber}: enter a valid Indian phone number.`);
        if (!role) rowErrors.push(`Row ${rowNumber}: Unsupported role. Use teacher, principal, accountant, or administrator.`);
        if (role !== 'teacher' && designation.toLowerCase() === 'class teacher') {
          rowErrors.push(`Row ${rowNumber}: Class Teacher designation is only valid for teacher role.`);
        }
        if (designation.toLowerCase() === 'class teacher') {
          rowErrors.push(`Row ${rowNumber}: Bulk upload does not assign class teachers. Create the teacher first and use Class Teacher Assignment later.`);
        }
        if (existingEmails.has(email)) rowErrors.push(`Row ${rowNumber}: Email "${email}" already exists.`);
        if (existingPhones.has(phone)) rowErrors.push(`Row ${rowNumber}: Phone "${phone}" already exists.`);
        if (fileEmails.has(email)) rowErrors.push(`Row ${rowNumber}: Email "${email}" is duplicated inside the file.`);
        if (filePhones.has(phone)) rowErrors.push(`Row ${rowNumber}: Phone "${phone}" is duplicated inside the file.`);
        
        if (rowErrors.length > 0) {
          errors.push(...rowErrors);
          return null;
        }

        fileEmails.add(email);
        filePhones.add(phone);

        return { name, email, phone, role, designation };
      });

      const preparedRows = preparedRowsWithNulls.filter((row): row is NonNullable<typeof row> => row !== null);

      if (preparedRows.length === 0 && errors.length > 0) {
        throw new Error(errors.slice(0, 8).join(' ') + (errors.length > 8 ? ' Resolve the remaining rows and upload again.' : ''));
      }

      for (const row of preparedRows) {
        const password = temporaryPassword(row.phone);
        const firebaseUid = await createFirebaseStaffAccount(row.email, password);
        const createdUser = await createUser({
          firebaseUid,
          organizationId: user.organizationId,
          branchId: user.branchId,
          name: row.name,
          email: row.email,
          phone: row.phone,
          role: row.role,
        });
        await createStaffRecord(createdUser.user_insert.id, row.designation, false);
        await markUserPasswordSetupRequired(createdUser.user_insert.id);
      }

      if (errors.length > 0) {
        setBulkUploadMessageType('warning');
        setBulkUploadMessage(
          `Uploaded ${preparedRows.length} staff records successfully. Skipped ${rows.length - preparedRows.length} invalid rows:\n${errors.slice(0, 5).join('\n')}${errors.length > 5 ? '\n...and more.' : ''}`,
        );
      } else {
        setBulkUploadMessageType('success');
        setBulkUploadMessage(
          `Uploaded ${preparedRows.length} staff records. Temporary passwords follow the same rule as single staff creation: Vidya@ + last 4 phone digits.`,
        );
      }
      notifySetupChanged();
      await fetchData(true);
    } catch (uploadError) {
      setBulkUploadMessageType('error');
      setBulkUploadMessage(uploadError instanceof Error ? uploadError.message : 'Staff bulk upload failed.');
    } finally {
      setBulkUploadSaving(false);
    }
  };

  const handleEditSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editTarget) return;
    if (!editForm.name.trim()) { setEditError('Name is required.'); return; }

    // Enforce: cannot change to principal
    if (editForm.role === 'principal') {
      setEditError('Cannot assign Principal role.');
      return;
    }

    setEditSaving(true);
    setEditError('');
    try {
      const nextName = editForm.name.trim();
      const nextPhone = normalizeIndianPhone(editForm.phone);
      const phoneValidationError = staffPhoneError(nextPhone);
      if (phoneValidationError) {
        setEditError(phoneValidationError);
        setEditSaving(false);
        return;
      }
      const duplicatePhoneOwner = allUsers.find((entry) =>
        entry.id !== editTarget.userId &&
        normalizeIndianPhone(entry.phone ?? '') === nextPhone
      );
      if (duplicatePhoneOwner) {
        const duplicateRole = duplicatePhoneOwner.role?.toLowerCase();
        setEditError(
          duplicateRole === 'parent'
            ? `Phone ${nextPhone} belongs to an existing parent account. Use Add Staff with this phone to link that parent account as staff; do not assign the same phone to a different staff record.`
            : `Phone ${nextPhone} is already assigned to ${duplicatePhoneOwner.name || 'another active user'}.`,
        );
        setEditSaving(false);
        return;
      }
      const nextRole = canChangeRole ? editForm.role : editTarget.user.role;
      const nextDesignation = nextRole === 'teacher'
        ? editForm.designation.trim() || 'Teacher'
        : defaultDesignationForRole(nextRole);
      const nextIsClassTeacher = nextRole === 'teacher' ? editForm.isClassTeacher : false;

      // Update user record
      await updateUser({
        userId: editTarget.userId,
        name: nextName,
        phone: nextPhone,
        role: nextRole,
      });

      // Update staff record if it exists, otherwise create it
      let staffRecordCreated = false;
      if (editTarget.staffRecordId) {
        await updateStaffRecord({
          staffId: editTarget.staffRecordId,
          designation: nextDesignation,
          isClassTeacher: nextIsClassTeacher,
        });
      } else {
        try {
          await createStaffRecord(
            editTarget.userId,
            nextDesignation,
            nextIsClassTeacher
          );
          staffRecordCreated = true;
        } catch (err: any) {
          if (err?.message?.includes('ALREADY_EXISTS') || err?.message?.includes('violates SQL unique constraint')) {
            console.warn('Staff record already exists for this user, skipping creation.');
          } else {
            throw err;
          }
        }
      }

      let updatedSubjects = dedupeTeacherSubjectAssignments(editTarget.user.teacherSubjectAssignments_on_teacher);

      // Remove subjects that were marked for removal
      if (editForm.removedSubjectIds.length > 0) {
        for (const subjectId of editForm.removedSubjectIds) {
          const assignments = (editTarget.user.teacherSubjectAssignments_on_teacher || []).filter(ts => ts.subjectId === subjectId);
          for (const assignment of assignments) {
            if (!assignment.id) continue;
            try {
              await removeTeacherSubject(assignment.id);
            } catch (err: any) {
              console.warn(`Failed to remove subject assignment: ${err?.message}`);
            }
          }
        }
        updatedSubjects = updatedSubjects.filter(ts => !editForm.removedSubjectIds.includes(ts.subjectId));
      }

      // Add new subject if selected and user is a teacher
      if (nextRole === 'teacher' && editForm.subjectId && user?.organizationId && user?.branchId) {
        let realSubjectId = editForm.subjectId;
        const subjectName = subjects.find(s => s.id === editForm.subjectId)?.name ?? '';

        // If this is a class-only subject (no Subject table record), create it first
        if (realSubjectId.startsWith('class_subject:')) {
          try {
            const result = await createSubject({
              organizationId: user.organizationId,
              branchId: user.branchId,
              name: subjectName,
            });
            realSubjectId = result.subject_insert.id;
          } catch (err: any) {
            if (err?.message?.includes('ALREADY_EXISTS') || err?.message?.includes('violates SQL unique constraint')) {
              const freshSubjects = await getBranchSubjects(user.branchId);
              const match = (freshSubjects.subjects ?? []).find(
                s => normalizeSubjectName(s.name) === normalizeSubjectName(subjectName)
              );
              if (match) realSubjectId = match.id;
              else throw new Error(`Could not resolve subject "${subjectName}"`);
            } else {
              throw err;
            }
          }
        }

        const alreadyAssigned = updatedSubjects.some(ts => ts.subjectId === realSubjectId);
        if (!alreadyAssigned) {
          let assignmentId: string | undefined;
          try {
            const result = await assignTeacherSubject({
              organizationId: user.organizationId,
              branchId: user.branchId,
              teacherId: editTarget.userId,
              subjectId: realSubjectId,
            });
            assignmentId = result.teacherSubjectAssignment_insert.id;
          } catch (err: any) {
            if (!err?.message?.includes('ALREADY_EXISTS')) {
              throw err;
            }
          }
          updatedSubjects = dedupeTeacherSubjectAssignments([
            ...updatedSubjects,
            { id: assignmentId, subjectId: realSubjectId, subject: { id: realSubjectId, name: subjectName } },
          ]);
        }
      }

      // Optimistic local state update so the UI reflects changes instantly
      const finalSubjects = dedupeTeacherSubjectAssignments(updatedSubjects);
      setAllUsers((current) =>
        current.map((entry) =>
          entry.id === editTarget.userId
            ? { ...entry, name: nextName, phone: nextPhone, role: nextRole, teacherSubjectAssignments_on_teacher: finalSubjects }
            : entry,
        ),
      );
      setStaff((current) =>
        current.map((entry) =>
          (entry.userId ?? entry.user?.id) === editTarget.userId
            ? {
                ...entry,
                designation: nextDesignation,
                isClassTeacher: nextIsClassTeacher,
                user: {
                  ...entry.user,
                  name: nextName,
                  phone: nextPhone,
                  role: nextRole,
                  teacherSubjectAssignments_on_teacher: finalSubjects,
                },
              }
            : entry,
        ),
      );

      setEditSuccess('Staff updated successfully.');
      setEditTarget(null);
      setToast(`${nextName} updated successfully`);
      clearToastSoon();

      if (staffRecordCreated) {
        notifySetupChanged();
      }
    } catch (err: unknown) {
      setEditError(friendlyStaffUpdateError(err));
    } finally { setEditSaving(false); }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deactivateUser(deleteTarget.userId);
      setStaff((current) => current.filter((entry) => (entry.userId ?? entry.user?.id) !== deleteTarget.userId));
      setAllUsers((current) => current.filter((entry) => entry.id !== deleteTarget.userId));
      setDeleteTarget(null);
      setToast(`${deleteTarget.user.name} deactivated`);
      clearToastSoon();
      notifySetupChanged();
      void fetchData(true);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Deactivation failed');
    } finally { setDeleting(false); }
  };

  return (
    <div>
      {/* ════════════════ LOADING OVERLAYS ════════════════ */}
      <LoadingOverlay visible={loading} message="Loading staff directory…" hint="Fetching staff records and subject allocations." />
      <LoadingOverlay visible={bulkUploadSaving} message="Processing bulk upload…" hint="Please do not close this window or navigate away." />

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: 20, right: 20, zIndex: 9999,
          padding: '12px 20px', borderRadius: 10,
          background: 'linear-gradient(135deg, #22C55E, #16A34A)',
          color: '#fff', fontWeight: 600, fontSize: 13,
          boxShadow: '0 8px 24px rgba(34,197,94,0.3)',
          animation: 'fadeIn 0.2s ease',
        }}>
          ✓ {toast}
        </div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: T.textStrong, margin: 0 }}>Staff</h1>
          <p style={{ color: T.textMuted, fontSize: 13, marginTop: 4 }}>
            {filtered.length} of {combined.length} staff member{combined.length !== 1 ? 's' : ''}
          </p>
        </div>
        {canCrud && (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button onClick={downloadStaffTemplate} style={cancelBtnStyle}>
              Sample Template
            </button>
            <button
              onClick={() => bulkUploadInputRef.current?.click()}
              disabled={bulkUploadSaving}
              style={{
                ...cancelBtnStyle,
                opacity: bulkUploadSaving ? 0.7 : 1,
                cursor: bulkUploadSaving ? 'not-allowed' : 'pointer',
              }}
            >
              {bulkUploadSaving ? 'Uploading…' : 'Bulk Upload'}
            </button>
            <input
              ref={bulkUploadInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleBulkUpload}
              style={{ display: 'none' }}
            />
            <button onClick={() => navigate('/staff/add')} style={{
              padding: '10px 20px', borderRadius: T.radius / 2, border: 'none', cursor: 'pointer',
              background: `linear-gradient(135deg, ${T.primary}, ${T.primaryLight})`,
              color: '#fff', fontWeight: 600, fontSize: 13,
              boxShadow: '0 4px 12px rgba(30,58,138,0.2)',
            }}>
              + Add Staff
            </button>
          </div>
        )}
      </div>

      {canCrud && (
        <div style={{
          background: T.cardBg,
          borderRadius: T.radius,
          padding: 16,
          border: `1px solid ${T.border}`,
          marginBottom: 16,
          display: 'grid',
          gap: 10,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <div>
              <div style={{ color: T.textStrong, fontSize: 15, fontWeight: 700 }}>Staff Bulk Upload</div>
              <div style={{ color: T.textMuted, fontSize: 12, marginTop: 4 }}>
                Required columns: Name, Email, Phone, Role. Designation is optional. Class teacher assignment is handled separately after staff creation.
              </div>
            </div>
            <div style={{ color: T.textMuted, fontSize: 12 }}>
              Supports `.xlsx`, `.xls`, and `.csv`
            </div>
          </div>
          {bulkUploadMessage && (
            <div style={{
              padding: '10px 12px',
              borderRadius: 10,
              border: `1px solid ${
                bulkUploadMessageType === 'success'
                  ? 'rgba(34,197,94,0.2)'
                  : bulkUploadMessageType === 'warning'
                    ? 'rgba(245,158,11,0.22)'
                    : 'rgba(239,68,68,0.22)'
              }`,
              background:
                bulkUploadMessageType === 'success'
                  ? 'rgba(34,197,94,0.08)'
                  : bulkUploadMessageType === 'warning'
                    ? 'rgba(245,158,11,0.08)'
                    : 'rgba(239,68,68,0.08)',
              color:
                bulkUploadMessageType === 'success'
                  ? T.success
                  : bulkUploadMessageType === 'warning'
                    ? '#B45309'
                    : T.danger,
              fontSize: 12,
            }}>
              {bulkUploadMessage}
            </div>
          )}
        </div>
      )}

      {/* Role filter chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
        {availableFilters.map(role => {
          const isActive = roleFilter === role;
          const count = role === 'all' ? combined.length : (roleCounts[role] ?? 0);
          return (
            <button key={role} onClick={() => setRoleFilter(role)} style={{
              padding: '6px 14px', borderRadius: 20,
              border: isActive ? `2px solid ${T.primary}` : `1px solid ${T.border}`,
              background: isActive ? `${T.primary}0F` : T.cardBg,
              color: isActive ? T.primary : T.textMuted,
              fontWeight: isActive ? 700 : 500, fontSize: 13, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6, transition: 'all 0.15s ease',
            }}>
              {ROLE_LABELS[role] ?? role}
              <span style={{
                background: isActive ? T.primary : '#E5E7EB',
                color: isActive ? '#fff' : T.textMuted,
                borderRadius: 10, padding: '1px 7px', fontSize: 11, fontWeight: 600,
              }}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Table */}
      {loading ? (
        <p style={{ color: T.textMuted }}>Loading…</p>
      ) : filtered.length === 0 ? (
        <div style={{
          background: T.cardBg, borderRadius: T.radius, padding: 32,
          border: `1px solid ${T.border}`, textAlign: 'center',
        }}>
          <p style={{ color: T.textMuted, fontSize: 14 }}>
            {roleFilter === 'all' ? 'No staff records found.' : `No ${ROLE_LABELS[roleFilter]?.toLowerCase()} found.`}
          </p>
        </div>
      ) : (
        <div style={{
          background: T.cardBg, borderRadius: T.radius, overflow: 'hidden',
          border: `1px solid ${T.border}`, boxShadow: '0 1px 4px rgba(30,58,138,0.06)',
        }}>
          <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', minWidth: 860, borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${T.border}`, background: '#F8FAFC' }}>
                {['Name', 'Email', 'Phone', 'Role', 'Designation', 'Subjects', 'Class Teacher?', ...(canCrud ? ['Actions'] : [])].map(h => (
                  <th key={h} style={{
                    padding: '14px 16px', textAlign: 'left', color: T.textMuted,
                    fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedStaff.map((s, idx) => {
                const isPrincipal = isPrincipalRecord(s);
                return (
                  <tr key={s.id ?? idx} style={{
                    borderBottom: idx < paginatedStaff.length - 1 ? `1px solid ${T.border}` : 'none',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#F8FAFC')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td style={{ padding: '12px 16px', color: T.textStrong, fontSize: 14, fontWeight: 500 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        {s.user.name}
                        {isPrincipal && (
                          <span style={{
                            padding: '2px 8px', borderRadius: 8, fontSize: 10, fontWeight: 700,
                            background: 'linear-gradient(135deg, #7C3AED, #6D28D9)',
                            color: '#fff', letterSpacing: 0.5,
                          }}>PRINCIPAL</span>
                        )}
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px', color: T.textMuted, fontSize: 13 }}>{s.user.email}</td>
                    <td style={{ padding: '12px 16px', color: T.textMuted, fontSize: 13 }}>{normalizeIndianPhone(s.user.phone ?? '') || '—'}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{
                        padding: '3px 10px', borderRadius: 12, fontSize: 11, fontWeight: 600,
                        background: (ROLE_CHIP_COLORS[s.user.role?.toLowerCase()] ?? ROLE_CHIP_COLORS.teacher).bg,
                        color: (ROLE_CHIP_COLORS[s.user.role?.toLowerCase()] ?? ROLE_CHIP_COLORS.teacher).text,
                      }}>{s.user.role}</span>
                    </td>
                    <td style={{ padding: '12px 16px', color: T.textMuted, fontSize: 13 }}>{s.designation || '—'}</td>
                    <td style={{ padding: '12px 16px', color: T.textMuted, fontSize: 13 }}>
                      {s.user.teacherSubjectAssignments_on_teacher && s.user.teacherSubjectAssignments_on_teacher.length > 0
                        ? Array.from(new Set(s.user.teacherSubjectAssignments_on_teacher.map(ts => ts.subject.name))).join(', ')
                        : (s.user.role === 'teacher' ? 'NA' : '—')}
                    </td>
                    <td style={{
                      padding: '12px 16px',
                      color: s.isClassTeacher ? T.success : T.textMuted,
                      fontSize: 13, fontWeight: s.isClassTeacher ? 600 : 400,
                    }}>
                      {s.isClassTeacher ? '✓ Yes' : 'No'}
                    </td>
                    {canCrud && (
                      <td style={{ padding: '12px 16px' }}>
                        {isPrincipal ? (
                          <span style={{ color: T.textMuted, fontSize: 11, fontStyle: 'italic' }}>Protected</span>
                        ) : (
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button onClick={() => openEdit(s)} style={actionBtnStyle(T.primary)}>Edit</button>
                            <button onClick={() => setDeleteTarget(s)} style={actionBtnStyle(T.danger)}>Deactivate</button>
                          </div>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
            padding: '14px 16px',
            borderTop: `1px solid ${T.border}`,
            background: '#F8FAFC',
          }}>
            <div style={{ color: T.textMuted, fontSize: 12 }}>
              Showing {showingFrom} to {showingTo} of {filtered.length} staff member{filtered.length !== 1 ? 's' : ''}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage === 1}
                style={paginationBtnStyle(currentPage === 1)}
              >
                Previous
              </button>
              <span style={{ color: T.textMuted, fontSize: 12, fontWeight: 600 }}>
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                disabled={currentPage >= totalPages}
                style={paginationBtnStyle(currentPage >= totalPages)}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ════════════════ EDIT MODAL ════════════════ */}
      {editTarget && (
        <div style={overlayStyle} onClick={() => setEditTarget(null)}>
          <div style={modalStyle} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: T.textStrong, margin: 0 }}>Edit Staff</h2>
              <button onClick={() => setEditTarget(null)} style={closeBtnStyle}>✕</button>
            </div>

            {editError && <div style={alertStyle(T.danger)}>{editError}</div>}
            {editSuccess && <div style={alertStyle(T.success)}>{editSuccess}</div>}

            <form onSubmit={handleEditSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <label style={labelStyle}>
                  Full Name *
                  <input value={editForm.name} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))}
                    required style={inputStyle} />
                </label>
                <label style={labelStyle}>
                  Email <span style={{ color: T.textMuted, fontSize: 11 }}>(read-only)</span>
                  <input value={editTarget.user.email} readOnly style={{ ...inputStyle, opacity: 0.6 }} />
                </label>
                <label style={labelStyle}>
                  Phone *
                  <input value={editForm.phone} onChange={e => setEditForm(f => ({ ...f, phone: e.target.value }))}
                    placeholder="+919876543210" style={inputStyle} />
                </label>
                <label style={labelStyle}>
                  Role *
                  <select value={editForm.role}
                    onChange={e => setEditForm(f => {
                      const nextRole = e.target.value;
                      return {
                        ...f,
                        role: nextRole,
                        designation: nextRole === 'teacher' ? f.designation || 'Teacher' : defaultDesignationForRole(nextRole),
                        isClassTeacher: nextRole === 'teacher' ? f.isClassTeacher : false,
                      };
                    })}
                    disabled={!canChangeRole}
                    style={{ ...inputStyle, opacity: canChangeRole ? 1 : 0.6 }}>
                    {EDITABLE_ROLES.map(r => <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>)}
                  </select>
                </label>
                <label style={labelStyle}>
                  Designation *
                  <input value={editForm.designation}
                    onChange={e => setEditForm(f => ({ ...f, designation: e.target.value }))}
                    required style={inputStyle} />
                </label>
                {editForm.role === 'teacher' ? (
                  <>
                    {/* Currently assigned subjects */}
                    {(() => {
                      const currentSubjects = dedupeTeacherSubjectAssignments(editTarget.user.teacherSubjectAssignments_on_teacher)
                        .filter(ts => !editForm.removedSubjectIds.includes(ts.subjectId));
                      return currentSubjects.length > 0 ? (
                        <div style={{ ...labelStyle, gridColumn: '1 / -1' }}>
                          <span style={{ fontSize: 13, fontWeight: 600, color: T.textStrong, marginBottom: 6, display: 'block' }}>Assigned Subjects</span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                            {currentSubjects.map(ts => (
                              <span key={`${ts.id ?? 'local'}:${ts.subjectId}`} style={{
                                display: 'inline-flex', alignItems: 'center', gap: 6,
                                padding: '4px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                                background: '#EEF2FF', color: '#4338CA', border: '1px solid #C7D2FE',
                              }}>
                                {ts.subject?.name || 'Unknown'}
                                <button type="button" onClick={() => setEditForm(f => ({ ...f, removedSubjectIds: [...f.removedSubjectIds, ts.subjectId] }))}
                                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444', fontSize: 14, fontWeight: 700, padding: 0, lineHeight: 1 }}
                                  title={`Remove ${ts.subject?.name}`}
                                >×</button>
                              </span>
                            ))}
                          </div>
                          {editForm.removedSubjectIds.length > 0 && (
                            <p style={{ color: T.danger, fontSize: 11, margin: '4px 0 0', fontStyle: 'italic' }}>
                              {editForm.removedSubjectIds.length} subject(s) will be removed on save
                            </p>
                          )}
                        </div>
                      ) : null;
                    })()}
                    <label style={labelStyle}>
                      Add Subject <span style={{ color: T.textMuted, fontSize: 11 }}>(optional)</span>
                      <select
                        value={editForm.subjectId || ''}
                        onChange={e => setEditForm(f => ({ ...f, subjectId: e.target.value }))}
                        style={inputStyle}
                      >
                        <option value="">-- Select Subject --</option>
                        {subjects.filter(s => {
                          const currentAssigned = dedupeTeacherSubjectAssignments(editTarget.user.teacherSubjectAssignments_on_teacher);
                          const stillAssigned = currentAssigned.filter(ts => !editForm.removedSubjectIds.includes(ts.subjectId));
                          return !stillAssigned.some(ts =>
                            ts.subjectId === s.id ||
                            normalizeSubjectName(ts.subject?.name) === normalizeSubjectName(s.name)
                          );
                        }).map(s => (
                          <option key={`${s.id}:${normalizeSubjectName(s.name)}`} value={s.id}>{s.name}</option>
                        ))}
                      </select>
                    </label>
                    <label style={{ ...labelStyle, display: 'flex', alignItems: 'center', gap: 8, flexDirection: 'row', marginTop: 24 }}>
                      <input type="checkbox" checked={editForm.isClassTeacher}
                        onChange={e => setEditForm(f => ({ ...f, isClassTeacher: e.target.checked }))} />
                      <span style={{ fontSize: 13, color: T.textStrong }}>Class Teacher</span>
                    </label>
                  </>
                ) : (
                  <div style={{ ...labelStyle, justifyContent: 'center', color: T.textMuted }}>
                    Class teacher & subject assignments are hidden for non-teaching roles.
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 12, borderTop: `1px solid ${T.border}` }}>
                <button type="button" onClick={() => setEditTarget(null)} style={cancelBtnStyle}>Cancel</button>
                <button type="submit" disabled={editSaving || !editHasChanges}
                  style={{ ...saveBtnStyle, opacity: editHasChanges ? 1 : 0.5, cursor: editHasChanges ? 'pointer' : 'not-allowed' }}>
                  {editSaving ? 'Saving…' : editHasChanges ? 'Save Changes' : 'No Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ════════════════ DELETE CONFIRMATION ════════════════ */}
      {deleteTarget && (
        <div style={overlayStyle} onClick={() => setDeleteTarget(null)}>
          <div style={{ ...modalStyle, maxWidth: 420 }} onClick={e => e.stopPropagation()}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: T.danger, margin: '0 0 12px' }}>⚠ Deactivate Staff</h2>
            <p style={{ color: T.textStrong, fontSize: 14, marginBottom: 4 }}>
              Are you sure you want to deactivate <strong>{deleteTarget.user.name}</strong>?
            </p>
            <p style={{ color: T.textMuted, fontSize: 12, marginBottom: 20 }}>
              This will set their account to inactive. They will no longer be able to log in.
              This action can be reversed by reactivating the account.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button onClick={() => setDeleteTarget(null)} style={cancelBtnStyle}>Cancel</button>
              <button onClick={handleDelete} disabled={deleting} style={{
                ...saveBtnStyle, background: `linear-gradient(135deg, ${T.danger}, #DC2626)`,
              }}>
                {deleting ? 'Deactivating…' : 'Confirm Deactivate'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Inline styles ──
const overlayStyle: React.CSSProperties = {
  position: 'fixed', inset: 0, zIndex: 1000,
  background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
};
const modalStyle: React.CSSProperties = {
  background: '#fff', borderRadius: 16, padding: 28, maxWidth: 600, width: '90%',
  boxShadow: '0 24px 64px rgba(0,0,0,0.15)', maxHeight: '90vh', overflowY: 'auto',
};
const labelStyle: React.CSSProperties = {
  display: 'flex', flexDirection: 'column', gap: 4, color: '#374151', fontSize: 12, fontWeight: 600,
};
const inputStyle: React.CSSProperties = {
  padding: '10px 12px', borderRadius: 8, border: '1px solid #D1D5DB',
  fontSize: 14, color: '#1F2937', outline: 'none', width: '100%', boxSizing: 'border-box',
};
const closeBtnStyle: React.CSSProperties = {
  background: 'transparent', border: 'none', fontSize: 18, cursor: 'pointer', color: '#6B7280',
};
const cancelBtnStyle: React.CSSProperties = {
  padding: '9px 18px', borderRadius: 8, border: '1px solid #D1D5DB',
  background: '#fff', color: '#6B7280', fontWeight: 600, fontSize: 13, cursor: 'pointer',
};
const saveBtnStyle: React.CSSProperties = {
  padding: '9px 18px', borderRadius: 8, border: 'none', cursor: 'pointer',
  background: 'linear-gradient(135deg, #1E3A8A, #3B5BDB)',
  color: '#fff', fontWeight: 600, fontSize: 13,
};
function actionBtnStyle(color: string): React.CSSProperties {
  return {
    padding: '5px 12px', borderRadius: 6, border: `1px solid ${color}20`,
    background: `${color}08`, color, fontSize: 12, fontWeight: 600, cursor: 'pointer',
  };
}

function paginationBtnStyle(disabled: boolean): React.CSSProperties {
  return {
    padding: '8px 14px',
    borderRadius: 10,
    border: `1px solid ${T.border}`,
    cursor: disabled ? 'not-allowed' : 'pointer',
    background: disabled ? '#E5E7EB' : T.cardBg,
    color: disabled ? '#9CA3AF' : T.textStrong,
    fontSize: 12,
    fontWeight: 600,
    opacity: disabled ? 0.8 : 1,
  };
}
function alertStyle(color: string): React.CSSProperties {
  return {
    padding: '10px 14px', borderRadius: 8, marginBottom: 16,
    background: `${color}10`, border: `1px solid ${color}30`,
    color, fontSize: 13,
  };
}
