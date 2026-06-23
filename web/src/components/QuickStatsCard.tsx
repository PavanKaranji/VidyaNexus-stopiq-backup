import Card from './Card';
import CircularProgress from './CircularProgress';
import { Users, Briefcase } from 'lucide-react';

interface QuickStatsCardProps {
  totalStudents: number;
  totalStaff: number;
}

export default function QuickStatsCard({ totalStudents, totalStaff }: QuickStatsCardProps) {
  const targetStudents = 600;
  const targetStaff = 200;
  const studentPercentage = (totalStudents / targetStudents) * 100;
  const staffPercentage = (totalStaff / targetStaff) * 100;

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-[var(--vn-text-strong)]">Quick Statistics</h3>
        <span className="rounded-full bg-[var(--vn-color-primary-50)] px-3 py-1 text-xs font-semibold text-[var(--vn-color-primary-700)]">
          Snapshot
        </span>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="flex flex-col items-center">
          <CircularProgress
            percentage={studentPercentage}
            color="#1E3A8A"
            label="of target"
          />
          <div className="mt-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Users className="w-5 h-5 text-[var(--vn-color-primary-700)]" />
              <p className="text-2xl font-bold text-[var(--vn-text-strong)]">{totalStudents}</p>
            </div>
            <p className="text-sm text-[var(--vn-text-muted)]">Total Students</p>
            <p className="mt-1 text-xs font-medium text-[var(--vn-text-subtle)]">Target: {targetStudents}</p>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <CircularProgress
            percentage={staffPercentage}
            color="#22C55E"
            label="of target"
          />
          <div className="mt-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Briefcase className="w-5 h-5 text-[var(--vn-color-success-500)]" />
              <p className="text-2xl font-bold text-[var(--vn-text-strong)]">{totalStaff}</p>
            </div>
            <p className="text-sm text-[var(--vn-text-muted)]">Total Staff</p>
            <p className="mt-1 text-xs font-medium text-[var(--vn-text-subtle)]">Target: {targetStaff}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
