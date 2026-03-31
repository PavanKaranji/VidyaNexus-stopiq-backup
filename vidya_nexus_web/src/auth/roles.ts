export type Role =
  | 'admin'
  | 'principal'
  | 'teacher'
  | 'parent'
  | 'accountant'
  | 'librarian'
  | 'lab_instructor';

export const ALL_ROLES: Role[] = [
  'admin',
  'principal',
  'teacher',
  'parent',
  'accountant',
  'librarian',
  'lab_instructor',
];

export const RolePermissions = {
  admin: ['viewCourses', 'gradeAssignments', 'manageFaculty', 'viewReports', 'manageStudents', 'manageFinance', 'manageAssets'] as const,
  principal: ['viewCourses', 'gradeAssignments', 'manageFaculty', 'viewReports', 'manageStudents'] as const,
  teacher: ['viewCourses', 'gradeAssignments', 'viewReports'] as const,
  parent: ['viewCourses', 'viewReports'] as const,
  accountant: ['viewReports', 'manageFinance'] as const,
  librarian: ['viewCourses', 'manageAssets'] as const,
  lab_instructor: ['viewCourses', 'gradeAssignments', 'manageAssets'] as const,
} as const;

export type Permission = (typeof RolePermissions)[Role][number];
