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
    <Card className="bg-white/80">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Quick Statistics</h3>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#007BFF]">
          Snapshot
        </span>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="flex flex-col items-center">
          <CircularProgress
            percentage={studentPercentage}
            color="#007BFF"
            label="of target"
          />
          <div className="mt-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Users className="w-5 h-5 text-blue-600" />
              <p className="text-2xl font-bold text-gray-800">{totalStudents}</p>
            </div>
            <p className="text-sm text-gray-600">Total Students</p>
            <p className="mt-1 text-xs font-medium text-gray-400">Target: {targetStudents}</p>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <CircularProgress
            percentage={staffPercentage}
            color="#28A745"
            label="of target"
          />
          <div className="mt-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Briefcase className="w-5 h-5 text-green-600" />
              <p className="text-2xl font-bold text-gray-800">{totalStaff}</p>
            </div>
            <p className="text-sm text-gray-600">Total Staff</p>
            <p className="mt-1 text-xs font-medium text-gray-400">Target: {targetStaff}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
