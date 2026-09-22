export type Role =
  | 'platform_admin'
  | 'administrator'
  | 'principal'
  | 'teacher'
  | 'parent'
  | 'accountant';

export const ALL_ROLES: Role[] = [
  'platform_admin',
  'administrator',
  'principal',
  'teacher',
  'parent',
  'accountant',
];

export const ROLE_LABELS: Record<Role, string> = {
  platform_admin: 'Platform Admin',
  administrator: 'Administrator',
  principal: 'Principal',
  teacher: 'Teacher',
  parent: 'Parent',
  accountant: 'Accountant',
};

export const RolePermissions = {
  platform_admin: [
    'manageOrgs',
    'manageBranches',
    'manageSubscriptions',
  ] as const,
  administrator: [
    'manageAcademicYear',
    'manageClasses',
    'manageEvents',
    'manageStaff',
    'manageStudents',
    'manageTimetable',
    'manageHolidays',
    'viewReports',
  ] as const,
  principal: [
    'manageAcademicYear',
    'manageClasses',
    'manageFees',
    'manageEvents',
    'manageStaff',
    'manageStudents',
    'manageTimetable',
    'manageHolidays',
    'viewReports',
  ] as const,
  accountant: ['manageStudents', 'manageStaff', 'manageTimetable', 'manageHolidays', 'manageFees', 'viewReports'] as const,
  teacher: ['markAttendance', 'manageAssignments', 'enterMarks', 'classWindow', 'viewReports'] as const,
  parent: ['viewAttendance', 'viewAssignments', 'viewMarks', 'viewClassWindow', 'viewReports'] as const,
} as const;

export type Permission = (typeof RolePermissions)[Role][number];

export const PLATFORM_ROLES: Role[] = [
  'platform_admin',
];

export const SCHOOL_APP_ROLES: Role[] = [
  'administrator',
  'principal',
  'accountant',
];

export const OPERATIONAL_ROLES: Role[] = [
  'administrator',
  'principal',
  'accountant',
];

export const FEE_ROLES: Role[] = [
  'administrator',
  'principal',
  'accountant',
];

export const SCHOOL_CALENDAR_ROLES: Role[] = [
  'administrator',
  'principal',
  'accountant',
];

/**
 * Map raw role string from Data Connect to our typed Role enum.
 */
export function mapApiRole(role: string): Role {
  const normalized = role.toLowerCase().replace(/[-\s]/g, '_');
  if (ALL_ROLES.includes(normalized as Role)) {
    return normalized as Role;
  }
  // Fallback mappings
  switch (normalized) {
    case 'super_admin':
      return 'platform_admin';
    default:
      return 'parent';
  }
}
