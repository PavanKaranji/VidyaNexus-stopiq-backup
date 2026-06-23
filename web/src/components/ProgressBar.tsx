interface ProgressBarProps {
  percentage: number;
  color?: 'navy' | 'green' | 'red' | 'amber';
  height?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const colorClasses = {
  navy: 'bg-gradient-to-r from-[#1E3A8A] to-[#4F6DFF]',
  green: 'bg-gradient-to-r from-[#16A34A] to-[#22C55E]',
  red: 'bg-gradient-to-r from-[#DC2626] to-[#EF4444]',
  amber: 'bg-gradient-to-r from-[#D97706] to-[#F59E0B]'
};

const heightClasses = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-4'
};

export default function ProgressBar({
  percentage,
  color = 'navy',
  height = 'md',
  showLabel = false
}: ProgressBarProps) {
  const clampedPercentage = Math.min(100, Math.max(0, percentage));

  return (
    <div className="w-full">
      <div className={`w-full bg-[var(--vn-surface-muted)] rounded-full overflow-hidden ${heightClasses[height]}`}>
        <div
          className={`${colorClasses[color]} ${heightClasses[height]} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${clampedPercentage}%` }}
        />
      </div>
      {showLabel && (
        <p className="text-sm text-[var(--vn-text-muted)] mt-1 text-right font-medium">{clampedPercentage}%</p>
      )}
    </div>
  );
}
