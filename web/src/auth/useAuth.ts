import { useAuthContext } from './AuthProvider';
import type { Permission } from './roles';

const LEGACY_PERMISSION_ALIASES: Record<string, Permission[]> = {
  manageFaculty: ['manageStaff', 'manageStudents', 'manageClasses'],
  manageTimetable: ['manageTimetable'],
  manageHolidays: ['manageHolidays'],
};

export function useAuth() {
  const context = useAuthContext();

  return {
    ...context,
    hasPermission: (permission: string) => {
      const mappedPermissions = LEGACY_PERMISSION_ALIASES[permission];
      if (mappedPermissions) {
        return mappedPermissions.some((mappedPermission) => context.hasPermission(mappedPermission));
      }
      return context.hasPermission(permission as Permission);
    },
  };
}

export { useAuthContext };
