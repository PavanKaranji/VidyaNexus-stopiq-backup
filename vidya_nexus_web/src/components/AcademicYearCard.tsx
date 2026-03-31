import Card from './Card';
import ProgressBar from './ProgressBar';
import { AcademicYear } from '../types';
import { Calendar, TrendingUp } from 'lucide-react';

interface AcademicYearCardProps {
  academicYear: AcademicYear;
}

const phases = ['Enrollment', 'Mid-Term', 'Promotion'];

export default function AcademicYearCard({ academicYear }: AcademicYearCardProps) {
  const currentPhaseIndex = phases.indexOf(academicYear.phase);

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Academic Year Status</h3>
        <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-lg">
          <Calendar className="w-4 h-4" />
          <span className="text-sm font-medium">{academicYear.year}</span>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-600">Overall Progress</span>
          <span className="text-sm font-bold text-blue-600">{academicYear.progress}%</span>
        </div>
        <ProgressBar percentage={academicYear.progress} color="blue" height="lg" />
      </div>

      <div className="space-y-4">
        {phases.map((phase, index) => {
          const isCompleted = index < currentPhaseIndex;
          const isCurrent = index === currentPhaseIndex;
          const isPending = index > currentPhaseIndex;

          return (
            <div key={phase} className="relative flex items-center gap-4">
              <div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0
                  ${isCompleted ? 'bg-green-500 text-white' : ''}
                  ${isCurrent ? 'bg-blue-500 text-white ring-4 ring-blue-100' : ''}
                  ${isPending ? 'bg-gray-200 text-gray-400' : ''}
                  transition-all duration-300
                `}
              >
                {isCompleted ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <span className="text-sm font-bold">{index + 1}</span>
                )}
              </div>

              <div className="flex-1">
                <p
                  className={`
                    text-sm font-semibold
                    ${isCompleted || isCurrent ? 'text-gray-800' : 'text-gray-400'}
                  `}
                >
                  {phase}
                </p>
                {isCurrent && (
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3 text-blue-600" />
                    <p className="text-xs text-blue-600 font-medium">In Progress</p>
                  </div>
                )}
              </div>

              {index < phases.length - 1 && (
                <div
                  className={`
                    absolute left-5 top-10 w-0.5 h-8
                    ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}
                  `}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div>
            <p className="font-medium">Start Date</p>
            <p>{new Date(academicYear.startDate).toLocaleDateString()}</p>
          </div>
          <div className="text-right">
            <p className="font-medium">End Date</p>
            <p>{new Date(academicYear.endDate).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
