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
        <h3 className="text-lg font-semibold text-[var(--vn-text-strong)]">Academic Year Status</h3>
        <div className="flex items-center gap-2 px-3 py-1 bg-[var(--vn-color-primary-50)] text-[var(--vn-color-primary-700)] rounded-xl">
          <Calendar className="w-4 h-4" />
          <span className="text-sm font-medium">{academicYear.year}</span>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-[var(--vn-text-muted)]">Overall Progress</span>
          <span className="text-sm font-bold text-[var(--vn-color-primary-700)]">{academicYear.progress}%</span>
        </div>
        <ProgressBar percentage={academicYear.progress} color="navy" height="lg" />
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
                  ${isCompleted ? 'bg-[var(--vn-color-success-500)] text-white' : ''}
                  ${isCurrent ? 'bg-[var(--vn-color-primary-700)] text-white ring-4 ring-[var(--vn-color-primary-50)]' : ''}
                  ${isPending ? 'bg-[var(--vn-surface-muted)] text-[var(--vn-text-subtle)] border border-[var(--vn-border-subtle)]' : ''}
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
                    ${isCompleted || isCurrent ? 'text-[var(--vn-text-strong)]' : 'text-[var(--vn-text-subtle)]'}
                  `}
                >
                  {phase}
                </p>
                {isCurrent && (
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3 text-[var(--vn-color-primary-700)]" />
                    <p className="text-xs text-[var(--vn-color-primary-700)] font-medium">In Progress</p>
                  </div>
                )}
              </div>

              {index < phases.length - 1 && (
                <div
                  className={`
                    absolute left-5 top-10 w-0.5 h-8
                    ${isCompleted ? 'bg-[var(--vn-color-success-500)]' : 'bg-[var(--vn-border-subtle)]'}
                  `}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-[var(--vn-border-subtle)]">
        <div className="flex items-center justify-between text-xs text-[var(--vn-text-muted)]">
          <div>
            <p className="font-semibold">Start Date</p>
            <p className="mt-0.5">{new Date(academicYear.startDate).toLocaleDateString()}</p>
          </div>
          <div className="text-right">
            <p className="font-semibold">End Date</p>
            <p className="mt-0.5">{new Date(academicYear.endDate).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
