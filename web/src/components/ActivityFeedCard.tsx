import Card from './Card';
import { Activity } from '../types';
import { Users, Briefcase, DollarSign, Calendar, Clock } from 'lucide-react';

interface ActivityFeedCardProps {
  activities: Activity[];
}

const activityIcons = {
  student: Users,
  staff: Briefcase,
  fee: DollarSign,
  academic: Calendar
};

const activityColors = {
  student: 'bg-[var(--vn-color-primary-50)] text-[var(--vn-color-primary-700)]',
  staff: 'bg-[var(--vn-color-success-50)] text-[var(--vn-color-success-600)]',
  fee: 'bg-[var(--vn-color-warning-50)] text-[var(--vn-color-warning-600)]',
  academic: 'bg-violet-50 text-violet-700'
};

function formatTimeAgo(timestamp: string): string {
  const now = new Date();
  const time = new Date(timestamp);
  const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60));

  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
  return `${Math.floor(diffInMinutes / 1440)}d ago`;
}

export default function ActivityFeedCard({ activities }: ActivityFeedCardProps) {
  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-[var(--vn-text-strong)]">Recent Activity</h3>
        <button className="text-sm font-semibold text-[var(--vn-color-primary-700)] hover:text-[var(--vn-color-primary-600)] transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-1 max-h-96 overflow-y-auto">
        {activities.map((activity) => {
          const Icon = activityIcons[activity.type];
          const colorClass = activityColors[activity.type];

          return (
            <div
              key={activity.id}
              className="flex items-start gap-4 p-3 rounded-xl hover:bg-[var(--vn-surface-muted)] transition-colors"
            >
              <div className={`p-2 rounded-xl ${colorClass} flex-shrink-0`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[var(--vn-text-strong)] font-medium">{activity.action}</p>
                <p className="text-xs text-[var(--vn-text-muted)] mt-0.5">By {activity.performedBy}</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-[var(--vn-text-subtle)] flex-shrink-0">
                <Clock className="w-3 h-3" />
                <span>{formatTimeAgo(activity.timestamp)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
