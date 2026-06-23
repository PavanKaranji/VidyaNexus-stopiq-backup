import Card from './Card';
import type { LucideIcon } from 'lucide-react';

type ProgressColor = 'navy' | 'green' | 'red';
type IndicatorTone = 'red' | 'amber' | 'green';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: 'navy' | 'green' | 'red' | 'amber';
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
  navy: {
    badge: 'bg-[#EFF4FF] text-[#1E3A8A]',
    icon: 'text-[#1E3A8A]',
    accent: 'from-[#1E3A8A0d] via-[#3B5BDB14] to-transparent'
  },
  green: {
    badge: 'bg-[#F0FDF4] text-[#16A34A]',
    icon: 'text-[#22C55E]',
    accent: 'from-[#22C55E0d] via-[#22C55E14] to-transparent'
  },
  red: {
    badge: 'bg-[#FEF2F2] text-[#DC2626]',
    icon: 'text-[#EF4444]',
    accent: 'from-[#EF44440d] via-[#EF444414] to-transparent'
  },
  amber: {
    badge: 'bg-[#FFFBEB] text-[#D97706]',
    icon: 'text-[#F59E0B]',
    accent: 'from-[#F59E0B0d] via-[#F59E0B14] to-transparent'
  }
};

const progressPalette: Record<ProgressColor, string> = {
  navy: 'from-[#1E3A8A] to-[#4F6DFF]',
  green: 'from-[#16A34A] to-[#22C55E]',
  red: 'from-[#EF4444] to-[#F87171]'
};

const indicatorPalette: Record<IndicatorTone, string> = {
  red: 'bg-[#FEF2F2] text-[#DC2626]',
  amber: 'bg-[#FFFBEB] text-[#D97706]',
  green: 'bg-[#F0FDF4] text-[#16A34A]'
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
  const IndicatorIcon = indicator?.icon;

  return (
    <Card
      hoverable
      onClick={onClick}
      className="relative overflow-hidden"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${scheme.accent} pointer-events-none`} />
        <div className="relative flex items-start justify-between">
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--vn-text-muted)] mb-1">{title}</p>
            <p className="text-3xl font-bold text-[var(--vn-text-strong)] leading-snug">{value}</p>
            {subtitle && <p className="text-sm text-[var(--vn-text-muted)] mt-1">{subtitle}</p>}
            {progress && (
              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--vn-text-muted)]">
                  <span>{progress.label ?? 'Progress'}</span>
                  <span className="text-[var(--vn-text-strong)]">{Math.round(progress.value)}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-[var(--vn-surface-muted)] overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${progressPalette[progress.color ?? 'navy']} transition-all duration-700 ease-out`}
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
                {IndicatorIcon && <IndicatorIcon className="w-3.5 h-3.5" />}
                <span>{indicator.label}</span>
              </div>
            )}
          </div>
          <div className={`p-3 rounded-xl ${scheme.badge}`}>
            <Icon className={`w-6 h-6 ${scheme.icon}`} />
          </div>
        </div>
    </Card>
  );
}
