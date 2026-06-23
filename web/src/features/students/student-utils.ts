import type {
  AcademicYearRecord,
  ClassRecord,
  StudentRecord,
} from '../../services/dataconnect';

export type StudentAdmissionStepId =
  | 'basic'
  | 'family'
  | 'academic'
  | 'additional'
  | 'review';

export type StudentAdmissionForm = {
  name: string;
  dob: string;
  gender: string;
  category: string;
  fatherName: string;
  fatherPhone: string;
  fatherEmail: string;
  motherName: string;
  motherPhone: string;
  motherEmail: string;
  emergencyContactPhone: string;
  hasGuardian: boolean;
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  academicYearId: string;
  classGrade: string;
  section: string;
  admissionNumber: string;
  firstLanguageId: string;
  secondLanguageId: string;
  thirdLanguageId: string;
  aadhaarNumber: string;
  religion: string;
  transferCertificateId: string;
  previousSchool: string;
};

export const STUDENT_ONBOARDING_DRAFT_KEY = 'vidyanexus:web:student-onboarding-draft';
const STUDENT_METADATA_PREFIX = 'VN_STUDENT_META:';

export type StudentMetadata = {
  qualification: string;
  category: string;
  religion: string;
  fatherPhone: string;
  motherPhone: string;
  motherEmail: string;
  emergencyContactPhone: string;
};

export const studentAdmissionSteps: Array<{
  id: StudentAdmissionStepId;
  label: string;
  description: string;
}> = [
  {
    id: 'basic',
    label: 'Basic details',
    description: 'Capture the student identity, DOB, gender, and category cleanly.',
  },
  {
    id: 'family',
    label: 'Parent / guardian details',
    description: 'Keep the primary and secondary family contacts clear in a single step.',
  },
  {
    id: 'academic',
    label: 'Academic placement',
    description: 'Choose year, class, section, and a smart admission number.',
  },
  {
    id: 'additional',
    label: 'Additional info',
    description: 'Capture supporting details without turning the flow into a form wall.',
  },
  {
    id: 'review',
    label: 'Review & submit',
    description: 'Do one calm final pass before creating the student record.',
  },
];

export const genderOptions = ['Female', 'Male', 'Other'];
export const categoryOptions = ['General', 'OBC', 'SC', 'ST', 'Minority', 'Other'];
export const religionOptions = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Jain', 'Buddhist', 'Other'];

export function parseStudentMetadata(raw: string | null | undefined): StudentMetadata {
  const value = raw?.trim();
  if (!value) return { qualification: '', category: '', religion: '', fatherPhone: '', motherPhone: '', motherEmail: '', emergencyContactPhone: '' };
  if (!value.startsWith(STUDENT_METADATA_PREFIX)) {
    return { qualification: value, category: '', religion: '', fatherPhone: '', motherPhone: '', motherEmail: '', emergencyContactPhone: '' };
  }

  try {
    const parsed = JSON.parse(value.slice(STUDENT_METADATA_PREFIX.length)) as Partial<StudentMetadata>;
    return {
      qualification: String(parsed.qualification ?? ''),
      category: String(parsed.category ?? ''),
      religion: String(parsed.religion ?? ''),
      fatherPhone: String(parsed.fatherPhone ?? ''),
      motherPhone: String(parsed.motherPhone ?? ''),
      motherEmail: String(parsed.motherEmail ?? ''),
      emergencyContactPhone: String(parsed.emergencyContactPhone ?? ''),
    };
  } catch {
    return { qualification: '', category: '', religion: '', fatherPhone: '', motherPhone: '', motherEmail: '', emergencyContactPhone: '' };
  }
}

export function buildStudentMetadata(
  existing: string | null | undefined,
  values: Partial<Pick<StudentMetadata, 'category' | 'religion' | 'fatherPhone' | 'motherPhone' | 'motherEmail' | 'emergencyContactPhone'>>,
) {
  const current = parseStudentMetadata(existing);
  const metadata: StudentMetadata = {
    qualification: current.qualification,
    category: (values.category ?? current.category).trim(),
    religion: (values.religion ?? current.religion).trim(),
    fatherPhone: normalizeIndianPhone(values.fatherPhone ?? current.fatherPhone),
    motherPhone: normalizeIndianPhone(values.motherPhone ?? current.motherPhone),
    motherEmail: (values.motherEmail ?? current.motherEmail).trim(),
    emergencyContactPhone: normalizeIndianPhone(values.emergencyContactPhone ?? current.emergencyContactPhone),
  };

  if (!metadata.qualification && !metadata.category && !metadata.religion && !metadata.fatherPhone && !metadata.motherPhone && !metadata.motherEmail && !metadata.emergencyContactPhone) return '';
  return `${STUDENT_METADATA_PREFIX}${JSON.stringify(metadata)}`;
}

export function createEmptyStudentAdmissionForm(): StudentAdmissionForm {
  return {
    name: '',
    dob: '',
    gender: '',
    category: '',
    fatherName: '',
    fatherPhone: '',
    fatherEmail: '',
    motherName: '',
    motherPhone: '',
    motherEmail: '',
    emergencyContactPhone: '',
    hasGuardian: false,
    guardianName: '',
    guardianPhone: '',
    guardianEmail: '',
    academicYearId: '',
    classGrade: '',
    section: '',
    admissionNumber: '',
    firstLanguageId: '',
    secondLanguageId: '',
    thirdLanguageId: '',
    aadhaarNumber: '',
    religion: '',
    transferCertificateId: '',
    previousSchool: '',
  };
}

export function normalizeIndianPhone(phone: string) {
  const trimmed = phone.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  if (hasPlus) return `+${digits}`;
  return digits;
}

export function isValidIndianPhone(phone: string) {
  return /^\+91\d{10}$/.test(normalizeIndianPhone(phone));
}

export function formatDate(date: string | null | undefined) {
  if (!date) return 'Not available';
  const resolved = new Date(date);
  if (Number.isNaN(resolved.getTime())) return date;
  return resolved.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatClassLabel(schoolClass?: { grade: number; section: string } | null) {
  if (!schoolClass) return 'Not assigned';
  return `Grade ${schoolClass.grade} · Section ${schoolClass.section}`;
}

export function formatAcademicYearLabel(year?: { name?: string | null; startDate?: string | null } | null) {
  if (!year) return 'Academic year not set';
  return year.name || year.startDate || 'Academic year';
}

export function getInitials(name: string) {
  return name
    .split(' ')
    .map((value) => value.trim())
    .filter(Boolean)
    .slice(0, 2)
    .map((value) => value.charAt(0).toUpperCase())
    .join('');
}

export function getResolvedClassId(form: StudentAdmissionForm, classes: ClassRecord[]) {
  const selectedGrade = Number(form.classGrade);
  if (!form.academicYearId || !selectedGrade || !form.section) return '';

  return (
    classes.find(
      (schoolClass) =>
        schoolClass.academicYearId === form.academicYearId &&
        schoolClass.grade === selectedGrade &&
        schoolClass.section === form.section,
    )?.id ?? ''
  );
}

export function getAvailableGrades(classes: ClassRecord[], academicYearId: string) {
  return Array.from(
    new Set(
      classes
        .filter((schoolClass) => schoolClass.academicYearId === academicYearId)
        .map((schoolClass) => schoolClass.grade),
    ),
  ).sort((left, right) => left - right);
}

export function getAvailableSections(
  classes: ClassRecord[],
  academicYearId: string,
  selectedGrade: string,
) {
  const grade = Number(selectedGrade);
  if (!academicYearId || !grade) return [];
  return classes
    .filter((schoolClass) => schoolClass.academicYearId === academicYearId && schoolClass.grade === grade)
    .map((schoolClass) => schoolClass.section)
    .sort((left, right) => left.localeCompare(right));
}

export function suggestAdmissionNumber({
  academicYears,
  classes,
  students,
  academicYearId,
  classGrade,
  section,
}: {
  academicYears: AcademicYearRecord[];
  classes: ClassRecord[];
  students: StudentRecord[];
  academicYearId: string;
  classGrade: string;
  section: string;
}) {
  const grade = Number(classGrade);
  if (!academicYearId || !grade || !section) return '';

  const schoolClass = classes.find(
    (item) =>
      item.academicYearId === academicYearId &&
      item.grade === grade &&
      item.section === section,
  );
  const academicYear = academicYears.find((item) => item.id === academicYearId);
  const yearToken =
    academicYear?.name.match(/(\d{4})/)?.[1] ??
    academicYear?.startDate?.slice(0, 4) ??
    new Date().getFullYear().toString();

  const usedNumbers = new Set(
    students
      .filter((student) => student.classId === schoolClass?.id)
      .map((student) => student.admissionNumber?.trim().toUpperCase())
      .filter(Boolean),
  );

  let index = usedNumbers.size + 1;
  while (index < 10000) {
    const suggestion = `VN-${yearToken}-${String(grade).padStart(2, '0')}${section.toUpperCase()}-${String(index).padStart(3, '0')}`;
    if (!usedNumbers.has(suggestion)) return suggestion;
    index += 1;
  }

  return `VN-${yearToken}-${String(Date.now()).slice(-6)}`;
}

export function getStepIndex(stepId: StudentAdmissionStepId) {
  return studentAdmissionSteps.findIndex((step) => step.id === stepId);
}

export function getLastNDates(days: number) {
  return Array.from({ length: days }, (_, index) => {
    const current = new Date();
    current.setDate(current.getDate() - index);
    return current.toISOString().slice(0, 10);
  }).reverse();
}

export function validateStudentAdmissionStep(
  stepId: StudentAdmissionStepId,
  form: StudentAdmissionForm,
  context: {
    classes: ClassRecord[];
    students: StudentRecord[];
    editingStudentId?: string;
  },
) {
  const errors: Record<string, string> = {};

  if (stepId === 'basic' || stepId === 'review') {
    if (!form.name.trim()) errors.name = 'Student name is required.';
    if (!form.dob) errors.dob = 'Date of birth is required.';
    if (!form.gender) errors.gender = 'Select a gender.';
    if (!form.category) errors.category = 'Select a category.';
  }

  if (stepId === 'family' || stepId === 'review') {
    if (!form.fatherName.trim() && !form.hasGuardian) {
      errors.fatherName = 'Father name is required unless a guardian is selected.';
    }
    if (!form.fatherPhone.trim()) {
      errors.fatherPhone = 'Father phone is required as the primary contact.';
    } else if (!isValidIndianPhone(form.fatherPhone)) {
      errors.fatherPhone = 'Enter a valid Indian number like +919876543210.';
    }
    if (form.fatherEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.fatherEmail.trim())) {
      errors.fatherEmail = 'Enter a valid father email address.';
    }
    if (form.motherPhone.trim() && !isValidIndianPhone(form.motherPhone)) {
      errors.motherPhone = 'Use a valid Indian number for the mother phone.';
    }
    if (form.motherEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.motherEmail.trim())) {
      errors.motherEmail = 'Enter a valid mother email address.';
    }
    if (form.emergencyContactPhone.trim() && !isValidIndianPhone(form.emergencyContactPhone)) {
      errors.emergencyContactPhone = 'Use a valid Indian number for the emergency contact.';
    }
    if (form.hasGuardian) {
      if (!form.guardianName.trim()) errors.guardianName = 'Guardian name is required.';
      if (!form.guardianPhone.trim()) {
        errors.guardianPhone = 'Guardian phone is required.';
      } else if (!isValidIndianPhone(form.guardianPhone)) {
        errors.guardianPhone = 'Enter a valid Indian number like +919876543210.';
      }
      if (form.guardianEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.guardianEmail.trim())) {
        errors.guardianEmail = 'Enter a valid guardian email address.';
      }
    }
  }

  if (stepId === 'academic' || stepId === 'review') {
    if (!form.academicYearId) errors.academicYearId = 'Select an academic year.';
    if (!form.classGrade) errors.classGrade = 'Select a class.';
    if (!form.section) errors.section = 'Select a section.';

    const classId = getResolvedClassId(form, context.classes);
    if (!classId && form.academicYearId && form.classGrade && form.section) {
      errors.section = 'This class-section is not configured yet.';
    }

    if (!form.admissionNumber.trim()) {
      errors.admissionNumber = 'Admission number is required.';
    } else {
      const admissionNumber = form.admissionNumber.trim().toLowerCase();
      const exists = context.students.some(
        (student) =>
          student.id !== context.editingStudentId &&
          student.admissionNumber?.trim().toLowerCase() === admissionNumber,
      );
      if (exists) errors.admissionNumber = 'Admission number already exists.';
    }

  }

  if (stepId === 'additional' || stepId === 'review') {
    if (form.aadhaarNumber.trim() && !/^\d{12}$/.test(form.aadhaarNumber.replace(/\D/g, ''))) {
      errors.aadhaarNumber = 'Aadhaar should contain exactly 12 digits.';
    }
  }

  return errors;
}
