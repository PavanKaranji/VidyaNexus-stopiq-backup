import {neonApi} from './neonApi';

export type DashboardData = {
  academicYears: Array<{id: string; name: string; isActive: boolean}>;
  classes: Array<{id: string; academicYearId: string; grade: number; section: string}>;
  feeConfigs: Array<{id: string; amount: number; isActive: boolean}>;
  holidays: Array<{id: string; title: string; date: string}>;
  events: Array<{id: string; title: string; eventDate: string}>;
  studentCounts: Array<{classId: string; count: number}>;
};

export function getDashboard(branchId: string) {
  return neonApi<DashboardData>(`/api/school/branches/${branchId}/dashboard`);
}
