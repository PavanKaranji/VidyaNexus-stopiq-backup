import { useState } from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import { Role } from '../auth/roles';

interface AppBarProps {
  user: {
    name: string;
    role: Role;
    email: string;
    avatar?: string;
  };
  onMenuClick: () => void;
}

export default function AppBar({ user, onMenuClick }: AppBarProps) {
  const [searchExpanded, setSearchExpanded] = useState(false);
  const roleLabel = user.role.replace(/([A-Z])/g, ' $1').trim();
  const avatarSrc = user.avatar ?? `https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=${encodeURIComponent(user.name)}`;

  return (
    <header className="sticky top-0 z-30 bg-[var(--color-surface)] shadow-sm border-b border-gray-200/60">
      <div className="flex items-center justify-between px-4 py-3 lg:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Menu className="w-6 h-6 text-gray-600" />
          </button>

          <h1 className="font-samarkan text-3xl lg:text-4xl text-[#007BFF] tracking-wide" style={{ textShadow: '2px 2px 4px rgba(0, 123, 255, 0.2)' }}>
            Vidyanexus
          </h1>
        </div>

        <div className="flex items-center gap-3 lg:gap-4">
          <div className="hidden lg:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search students, staff, fees..."
                className="w-64 xl:w-80 pl-10 pr-4 py-2 rounded-xl border border-gray-200 bg-white/70 focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent transition-all"
              />
            </div>
          </div>

          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setSearchExpanded(!searchExpanded)}
          >
            <Search className="w-6 h-6 text-gray-600" />
          </button>

          <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <Bell className="w-6 h-6 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <div className="flex items-center gap-3 pl-3 lg:pl-4 border-l border-gray-200">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-gray-800">{user.name}</p>
              <p className="text-xs text-gray-500">{roleLabel}</p>
            </div>
            <img
              src={avatarSrc}
              alt={user.name}
              className="w-10 h-10 rounded-full ring-2 ring-[#007BFF1a] hover:ring-[#007BFF33] transition-all cursor-pointer"
            />
          </div>
        </div>
      </div>

      {searchExpanded && (
        <div className="lg:hidden px-4 pb-4 border-t border-gray-100 pt-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search students, staff, fees..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
              autoFocus
            />
          </div>
        </div>
      )}
    </header>
  );
}
