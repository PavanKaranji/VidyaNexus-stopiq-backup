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
  student: 'bg-[#E7F1FF] text-[#007BFF]',
  staff: 'bg-[#E8F7EE] text-[#28A745]',
  fee: 'bg-[#FFF8E5] text-[#FFC107]',
  academic: 'bg-[#F0E9FF] text-[#6F42C1]'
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
        <h3 className="text-lg font-semibold text-gray-800">Recent Activity</h3>
        <button className="text-sm font-semibold text-[#007BFF] hover:underline">
          View All
        </button>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities.map((activity) => {
          const Icon = activityIcons[activity.type];
          const colorClass = activityColors[activity.type];

          return (
            <div
              key={activity.id}
              className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className={`p-2 rounded-lg ${colorClass} flex-shrink-0`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-800 font-medium">{activity.action}</p>
                <p className="text-xs text-gray-500 mt-1">By {activity.performedBy}</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-400 flex-shrink-0">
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
