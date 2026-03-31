import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Eye, Edit, Trash2, Search } from 'lucide-react';
import DataTable, { Column } from '../components/management/DataTable';
import { FormField } from '../components/management/FormModal';
import BulkUpload from '../components/management/BulkUpload';
import SubjectLegend from '../components/management/SubjectLegend';
import Toast, { ToastType } from '../components/Toast';
import { staff as staffSeed, students as studentSeed } from '../data/mockData';
import { useAuth } from '../auth/useAuth';

const SUBJECT_PALETTE: Record<string, string> = {
  Mathematics: '#4E7CA6',
  Science: '#5A8F7B',
  Social: '#A67E5B',
  English: '#6C5B7B',
  'Language-1': '#B27C66',
  'Language-2': '#6E8B74'
};

const subjectKeys = Object.keys(SUBJECT_PALETTE);

type ManagementMode = 'students' | 'staff';

type StudentRecord = {
  id: string;
  name: string;
  grade: string;
  section: string;
  admissionNumber: string;
  parentName: string;
  contact: string;
  subjects: string[];
};

type StaffRecord = {
  id: string;
  name: string;
  department: string;
  role: string;
  staffId: string;
  contact: string;
  subjects: string[];
};

type StudentFormValues = {
  name: string;
  grade: string;
  section: string;
  admissionNumber: string;
  parentName: string;
  contact: string;
};

type StaffFormValues = {
  name: string;
  department: string;
  role: string;
  staffId: string;
  contact: string;
};

interface PeopleManagementProps {
  mode: ManagementMode;
}

interface ToastState {
  message: string;
  type: ToastType;
}

const STUDENT_FIELDS: FormField[] = [
  {
    name: 'name',
    label: 'Full Name',
    required: true,
    pattern: /^[A-Za-z ]{3,}$/, // letters and spaces, min length 3
    patternMessage: 'Please enter a valid name (letters and spaces only).'
  },
  {
    name: 'grade',
    label: 'Class / Grade',
    required: true,
    pattern: /^Grade [1-9][0-2]?$/,
    patternMessage: 'Format example: Grade 6'
  },
  {
    name: 'section',
    label: 'Section',
    required: true,
    pattern: /^[A-Z]{1,2}$/,
    patternMessage: 'Use uppercase letters (A, B, C...).'
  },
  {
    name: 'admissionNumber',
    label: 'Admission Number',
    required: true,
    pattern: /^S[0-9]{4}$/,
    patternMessage: 'Format example: S0001'
  },
  {
    name: 'parentName',
    label: 'Parent / Guardian Name',
    required: true,
    pattern: /^[A-Za-z ]{3,}$/, // same as name
    patternMessage: 'Please enter a valid name.'
  },
  {
    name: 'contact',
    label: 'Contact Number',
    type: 'tel',
    required: true,
    pattern: /^[0-9]{10}$/,
    patternMessage: 'Enter a 10 digit contact number.'
  }
];

const STAFF_FIELDS: FormField[] = [
  {
    name: 'name',
    label: 'Full Name',
    required: true,
    pattern: /^[A-Za-z ]{3,}$/, // letters only
    patternMessage: 'Please enter a valid name (letters and spaces only).'
  },
  {
    name: 'department',
    label: 'Department / Subject',
    required: true,
    pattern: /^[A-Za-z &]{3,}$/,
    patternMessage: 'Department should contain at least 3 letters.'
  },
  {
    name: 'role',
    label: 'Role',
    type: 'select',
    required: true,
    options: [
      { label: 'Lab Instructor', value: 'Lab Instructor' },
      { label: 'Non-Teaching', value: 'Non-Teaching' },
      { label: 'Accountant', value: 'Accountant' },
      { label: 'Management Head', value: 'Management Head' },
      { label: 'Principal', value: 'Principal' }
    ]
  },
  {
    name: 'staffId',
    label: 'Staff ID',
    required: true,
    pattern: /^T[0-9]{4}$/,
    patternMessage: 'Format example: T0001'
  },
  {
    name: 'contact',
    label: 'Contact Number',
    type: 'tel',
    required: true,
    pattern: /^[0-9]{10}$/,
    patternMessage: 'Enter a 10 digit contact number.'
  }
];

const initialStudentRecords: StudentRecord[] = studentSeed.slice(0, 60).map((student, index) => ({
  id: student.id,
  name: student.name,
  grade: student.class,
  section: ['A', 'B', 'C', 'D'][index % 4],
  admissionNumber: student.id,
  parentName: `Parent ${student.name.split(' ')[1] ?? 'Guardian'}`,
  contact: String(9800000000 + index),
  subjects: generateSubjects(index)
}));

const formatStaffRole = (role: string) => {
  switch (role) {
    case 'LabInstructor':
      return 'Lab Instructor';
    case 'NonTeachingStaff':
      return 'Non-Teaching';
    case 'ManagementHead':
      return 'Management Head';
    case 'Accountant':
      return 'Accountant';
    case 'Principal':
      return 'Principal';
    default:
      return role;
  }
};

const initialStaffRecords: StaffRecord[] = staffSeed.slice(0, 40).map((member, index) => ({
  id: member.id,
  name: member.name,
  department: member.department,
  role: formatStaffRole(member.role),
  staffId: member.id,
  contact: String(9900000000 + index),
  subjects: generateSubjects(index + 3)
}));

function generateSubjects(seed: number) {
  const count = (seed % 3) + 1;
  const subjects = new Set<string>();
  for (let i = 0; i < count; i += 1) {
    const subject = subjectKeys[(seed + i) % subjectKeys.length];
    subjects.add(subject);
  }
  return Array.from(subjects);
}

function PeopleManagement({ mode }: PeopleManagementProps) {
  const navigate = useNavigate();
  const { hasPermission } = useAuth();
  const [students, setStudents] = useState<StudentRecord[]>(initialStudentRecords);
  const [staff, setStaff] = useState<StaffRecord[]>(initialStaffRecords);
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<string | null>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState<ToastState | null>(null);

  const pageSize = 10;
  const isStudentMode = mode === 'students';
  const addLabel = isStudentMode ? 'Add Student' : 'Add Staff';
  const entityName = isStudentMode ? 'Students' : 'Staff';
  const canAdd = hasPermission('manageFaculty');

  const records = isStudentMode ? students : staff;

  useEffect(() => {
    setPage(1);
    setSearch('');
    setSortKey('name');
    setSortDirection('asc');
  }, [isStudentMode]);

  const filteredRecords = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const dataset = records.filter((record) => {
      if (!normalizedSearch) return true;
      return (
        record.name.toLowerCase().includes(normalizedSearch) ||
        record.id.toLowerCase().includes(normalizedSearch) ||
        ('admissionNumber' in record && (record as StudentRecord).admissionNumber.toLowerCase().includes(normalizedSearch)) ||
        ('staffId' in record && (record as StaffRecord).staffId.toLowerCase().includes(normalizedSearch))
      );
    });

    if (!sortKey) return dataset;

    return [...dataset].sort((a, b) => {
      const valueA = (a as any)[sortKey] ?? '';
      const valueB = (b as any)[sortKey] ?? '';
      if (typeof valueA === 'string' && typeof valueB === 'string') {
        return sortDirection === 'asc'
          ? valueA.localeCompare(valueB)
          : valueB.localeCompare(valueA);
      }
      return 0;
    });
  }, [records, search, sortKey, sortDirection, isStudentMode]);

  const total = filteredRecords.length;
  const paginatedRecords = useMemo(
    () => filteredRecords.slice((page - 1) * pageSize, page * pageSize),
    [filteredRecords, page, pageSize]
  );

  const columns: Column<StudentRecord | StaffRecord>[] = isStudentMode
    ? [
        {
          key: 'name',
          label: 'Name',
          sortable: true,
          render: (record) => (
            <div className="space-y-1">
              <p className="font-semibold text-gray-800">{record.name}</p>
              <div className="flex flex-wrap gap-1">
                {(record as StudentRecord).subjects.map((subject) => (
                  <span
                    key={subject}
                    className="px-2 py-0.5 text-xs font-medium rounded-full bg-opacity-10"
                    style={{
                      backgroundColor: `${SUBJECT_PALETTE[subject]}20`,
                      color: SUBJECT_PALETTE[subject]
                    }}
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          )
        },
        {
          key: 'grade',
          label: 'Class / Grade',
          sortable: true,
          render: (record) => (
            <div>
              <p className="text-sm font-medium text-gray-700">{(record as StudentRecord).grade}</p>
              <p className="text-xs text-gray-500">Section {(record as StudentRecord).section}</p>
            </div>
          )
        },
        {
          key: 'admissionNumber',
          label: 'Admission Number',
          sortable: true
        },
        {
          key: 'parentName',
          label: 'Parent / Contact',
          sortable: true,
          render: (record) => (
            <div>
              <p className="text-sm font-medium text-gray-700">{(record as StudentRecord).parentName}</p>
              <p className="text-xs text-gray-500">{(record as StudentRecord).contact}</p>
            </div>
          )
        },
        {
          key: 'actions',
          label: 'Actions',
          render: () => (
            <div className="flex items-center gap-3">
              <button className="text-blue-500 hover:text-blue-600" aria-label="View">
                <Eye className="w-4 h-4" />
              </button>
              <button className="text-amber-500 hover:text-amber-600" aria-label="Edit">
                <Edit className="w-4 h-4" />
              </button>
              <button className="text-red-500 hover:text-red-600" aria-label="Delete">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )
        }
      ]
    : [
        {
          key: 'name',
          label: 'Name',
          sortable: true,
          render: (record) => (
            <div className="space-y-1">
              <p className="font-semibold text-gray-800">{record.name}</p>
              <div className="flex flex-wrap gap-1">
                {(record as StaffRecord).subjects.map((subject) => (
                  <span
                    key={subject}
                    className="px-2 py-0.5 text-xs font-medium rounded-full bg-opacity-10"
                    style={{
                      backgroundColor: `${SUBJECT_PALETTE[subject]}20`,
                      color: SUBJECT_PALETTE[subject]
                    }}
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          )
        },
        {
          key: 'department',
          label: 'Department / Subject',
          sortable: true
        },
        {
          key: 'role',
          label: 'Role',
          sortable: true
        },
        {
          key: 'staffId',
          label: 'Staff ID',
          sortable: true
        },
        {
          key: 'contact',
          label: 'Contact',
          sortable: true
        },
        {
          key: 'actions',
          label: 'Actions',
          render: () => (
            <div className="flex items-center gap-3">
              <button className="text-blue-500 hover:text-blue-600" aria-label="View">
                <Eye className="w-4 h-4" />
              </button>
              <button className="text-amber-500 hover:text-amber-600" aria-label="Edit">
                <Edit className="w-4 h-4" />
              </button>
              <button className="text-red-500 hover:text-red-600" aria-label="Delete">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )
        }
      ];

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const handleBulkUpload = (records: StudentRecord[] | StaffRecord[]) => {
    if (isStudentMode) {
      setStudents((prev) => [...(records as StudentRecord[]), ...prev]);
    } else {
      setStaff((prev) => [...(records as StaffRecord[]), ...prev]);
    }
    setToast({
      message: `Successfully added ${records.length} ${isStudentMode ? 'student' : 'staff'} record${records.length === 1 ? '' : 's'}.`,
      type: 'success'
    });
    setPage(1);
  };

  const expectedHeaders = isStudentMode
    ? ['name', 'grade', 'section', 'admissionNumber', 'parentName', 'contact']
    : ['name', 'department', 'role', 'staffId', 'contact'];

  const sampleData = isStudentMode
    ? [
        {
          name: 'John Doe',
          grade: 'Grade 8',
          section: 'A',
          admissionNumber: 'S1234',
          parentName: 'Mary Doe',
          contact: '9876543210'
        }
      ]
    : [
        {
          name: 'Anita Sharma',
          department: 'Science',
          role: 'Lab Instructor',
          staffId: 'T1234',
          contact: '9898989898'
        }
      ];

  const validator = (row: Record<string, string>) => {
    const fieldDefinitions = isStudentMode ? STUDENT_FIELDS : STAFF_FIELDS;
    for (const field of fieldDefinitions) {
      const value = (row[field.name] ?? '').trim();
      if (field.required && !value) {
        return { isValid: false, reason: `${field.label} is required.` };
      }
      if (value && field.pattern && !field.pattern.test(value)) {
        return { isValid: false, reason: field.patternMessage ?? `${field.label} is invalid.` };
      }
    }

    const uniqueValue = isStudentMode ? row.admissionNumber : row.staffId;
    if (
      records.some((record) =>
        isStudentMode
          ? (record as StudentRecord).admissionNumber.toLowerCase() === uniqueValue.toLowerCase()
          : (record as StaffRecord).staffId.toLowerCase() === uniqueValue.toLowerCase()
      )
    ) {
      return { isValid: false, reason: 'Duplicate ID found in existing records.' };
    }

    if (isStudentMode) {
      const record: StudentRecord = {
        id: row.admissionNumber,
        name: row.name,
        grade: row.grade,
        section: row.section,
        admissionNumber: row.admissionNumber,
        parentName: row.parentName,
        contact: row.contact,
        subjects: generateSubjects(Math.floor(Math.random() * 10))
      };
      return { isValid: true, record };
    }

    const record: StaffRecord = {
      id: row.staffId,
      name: row.name,
      department: row.department,
      role: row.role,
      staffId: row.staffId,
      contact: row.contact,
      subjects: generateSubjects(Math.floor(Math.random() * 10))
    };
    return { isValid: true, record };
  };

  const renderPreviewRow = (record: StudentRecord | StaffRecord) => (
    <>
      <td className="px-3 py-2 font-semibold text-gray-700">{record.name}</td>
      {isStudentMode ? (
        <>
          <td className="px-3 py-2 text-gray-600">{(record as StudentRecord).grade}</td>
          <td className="px-3 py-2 text-gray-600">{(record as StudentRecord).admissionNumber}</td>
        </>
      ) : (
        <>
          <td className="px-3 py-2 text-gray-600">{(record as StaffRecord).department}</td>
          <td className="px-3 py-2 text-gray-600">{(record as StaffRecord).staffId}</td>
        </>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 lg:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{entityName} Management</h1>
            <p className="text-gray-600">Monitor records, add new entries, and streamline bulk imports.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/dashboard')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              ← Back
            </button>
            {canAdd && (
              <button
                onClick={() => navigate(isStudentMode ? '/students/add' : '/staff/add')}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0B62FF] to-[#3694FF] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-105"
              >
                <Plus className="w-4 h-4" /> {addLabel}
              </button>
            )}
            <BulkUpload
              entityName={entityName}
              expectedHeaders={expectedHeaders}
              sampleData={sampleData}
              onRecordsReady={handleBulkUpload}
              validator={(row) => validator(row)}
              renderPreviewRow={renderPreviewRow}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-white border border-gray-100 rounded-2xl shadow-sm p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                  }}
                  placeholder={`Search by name or ${isStudentMode ? 'admission number' : 'staff ID'}`}
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
                />
              </div>
              <p className="text-sm text-gray-500">{total} total {entityName.toLowerCase()}</p>
            </div>
          </div>
          <SubjectLegend />
        </div>

        <DataTable
          columns={columns}
          data={paginatedRecords}
          sortKey={sortKey}
          sortDirection={sortDirection}
          onSort={handleSort}
          page={page}
          pageSize={pageSize}
          total={total}
          onPageChange={setPage}
          emptyMessage={`No ${entityName.toLowerCase()} match your filters.`}
        />
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default PeopleManagement;
