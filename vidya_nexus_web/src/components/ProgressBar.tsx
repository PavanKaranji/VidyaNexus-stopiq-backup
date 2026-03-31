interface ProgressBarProps {
  percentage: number;
  color?: 'blue' | 'green' | 'red' | 'yellow';
  height?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const colorClasses = {
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  red: 'bg-red-500',
  yellow: 'bg-yellow-500'
};

const heightClasses = {
  sm: 'h-2',
  md: 'h-3',
  lg: 'h-4'
};

export default function ProgressBar({
  percentage,
  color = 'blue',
  height = 'md',
  showLabel = false
}: ProgressBarProps) {
  const clampedPercentage = Math.min(100, Math.max(0, percentage));

  return (
    <div className="w-full">
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${heightClasses[height]}`}>
        <div
          className={`${colorClasses[color]} ${heightClasses[height]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${clampedPercentage}%` }}
        />
      </div>
      {showLabel && (
        <p className="text-sm text-gray-600 mt-1 text-right">{clampedPercentage}%</p>
      )}
    </div>
  );
}
