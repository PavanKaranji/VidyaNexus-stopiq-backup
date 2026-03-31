import Card from './Card';
import { Video as LucideIcon } from 'lucide-react';

type ProgressColor = 'blue' | 'green' | 'red';
type IndicatorTone = 'red' | 'amber' | 'green';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: 'blue' | 'green' | 'red' | 'yellow';
  onClick?: () => void;
  subtitle?: string;
  progress?: {
    value: number;
    label?: string;
    color?: ProgressColor;
  };
  indicator?: {
    label: string;
    tone: IndicatorTone;
    icon?: LucideIcon;
  };
}

const palette: Record<StatsCardProps['color'], { badge: string; icon: string; accent: string }> = {
  blue: {
    badge: 'bg-[#E7F1FF] text-[#0B5ED7]',
    icon: 'text-[#007BFF]',
    accent: 'from-[#007BFF0d] via-[#007BFF14] to-transparent'
  },
  green: {
    badge: 'bg-[#E8F7EE] text-[#1E8E3E]',
    icon: 'text-[#28A745]',
    accent: 'from-[#28A7450d] via-[#28A74514] to-transparent'
  },
  red: {
    badge: 'bg-[#FEEBEC] text-[#C03221]',
    icon: 'text-[#DC3545]',
    accent: 'from-[#DC35450d] via-[#DC354514] to-transparent'
  },
  yellow: {
    badge: 'bg-[#FFF4E5] text-[#B27200]',
    icon: 'text-[#FFC107]',
    accent: 'from-[#FFC1070d] via-[#FFC10714] to-transparent'
  }
};

const progressPalette: Record<ProgressColor, string> = {
  blue: 'from-[#0B62FF] to-[#4D9DFF]',
  green: 'from-[#1F9E3D] to-[#28A745]',
  red: 'from-[#FF6B6B] to-[#DC3545]'
};

const indicatorPalette: Record<IndicatorTone, string> = {
  red: 'bg-[#FEEBEC] text-[#C03221]',
  amber: 'bg-[#FFF4E5] text-[#B27200]',
  green: 'bg-[#E8F7EE] text-[#1E8E3E]'
};

export default function StatsCard({
  title,
  value,
  icon: Icon,
  color,
  onClick,
  subtitle,
  progress,
  indicator,
}: StatsCardProps) {
  const scheme = palette[color];

  return (
    <Card
      hoverable
      onClick={onClick}
      className="relative overflow-hidden"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${scheme.accent} pointer-events-none`} />
        <div className="relative flex items-start justify-between">
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">{title}</p>
            <p className="text-3xl font-bold text-gray-900 leading-snug">{value}</p>
            {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
            {progress && (
              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px] font-semibold text-gray-500">
                  <span>{progress.label ?? 'Progress'}</span>
                  <span className="text-gray-700">{Math.round(progress.value)}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-gray-200 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${progressPalette[progress.color ?? 'blue']}`}
                    style={{ width: `${Math.min(Math.max(progress.value, 0), 100)}%` }}
                    role="progressbar"
                    aria-valuenow={Math.round(progress.value)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  />
                </div>
              </div>
            )}
            {indicator && (
              <div className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${indicatorPalette[indicator.tone]}`}>
                {indicator.icon && <indicator.icon className="w-3.5 h-3.5" />}
                <span>{indicator.label}</span>
              </div>
            )}
          </div>
          <div className={`p-3 rounded-xl ${scheme.badge} shadow-inner`}>
            <Icon className={`w-6 h-6 ${scheme.icon}`} />
          </div>
        </div>
    </Card>
  );
}
