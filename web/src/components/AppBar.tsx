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
  const avatarSrc = user.avatar ?? `https://ui-avatars.com/api/?background=1E3A8A&color=fff&name=${encodeURIComponent(user.name)}`;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[var(--vn-border-subtle)]">
      <div className="flex h-[72px] items-center justify-between px-4 lg:px-8">
        {/* Left: Menu + Brand */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-xl hover:bg-[var(--vn-surface-muted)] transition-colors"
          >
            <Menu className="w-5 h-5 text-[var(--vn-text-muted)]" />
          </button>

          <div className="hidden sm:flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold lg:hidden"
              style={{ background: 'var(--vn-gradient-primary)' }}
            >
              VN
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--vn-text-strong)]">Welcome back</p>
              <p className="text-xs text-[var(--vn-text-muted)]">{user.name}</p>
            </div>
          </div>
        </div>

        {/* Right: Search + Notifications + Avatar */}
        <div className="flex items-center gap-2 lg:gap-3">
          {/* Desktop Search */}
          <div className="hidden lg:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--vn-text-subtle)]" />
              <input
                type="text"
                placeholder="Search students, staff, fees..."
                className="w-64 rounded-xl border border-[var(--vn-border-subtle)] bg-[var(--vn-surface-muted)] py-2.5 pl-10 pr-4 text-sm text-[var(--vn-text-default)] placeholder:text-[var(--vn-text-subtle)] focus:border-[var(--vn-color-primary-600)] focus:outline-none focus:ring-2 focus:ring-[rgba(59,91,219,0.15)] focus:bg-white xl:w-80 transition-all duration-200"
              />
            </div>
          </div>

          {/* Mobile Search Toggle */}
          <button
            className="lg:hidden p-2 rounded-xl hover:bg-[var(--vn-surface-muted)] transition-colors"
            onClick={() => setSearchExpanded(!searchExpanded)}
          >
            <Search className="w-5 h-5 text-[var(--vn-text-muted)]" />
          </button>

          {/* Notification Bell */}
          <button className="relative p-2 rounded-xl hover:bg-[var(--vn-surface-muted)] transition-colors">
            <Bell className="w-5 h-5 text-[var(--vn-text-muted)]" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--vn-color-error-500)] rounded-full ring-2 ring-white"></span>
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-3 lg:pl-4 border-l border-[var(--vn-border-subtle)]">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-[var(--vn-text-strong)]">{user.name}</p>
              <p className="text-xs text-[var(--vn-text-muted)] capitalize">{roleLabel}</p>
            </div>
            <img
              src={avatarSrc}
              alt={user.name}
              className="w-10 h-10 rounded-xl ring-2 ring-[var(--vn-color-primary-50)] hover:ring-[var(--vn-color-primary-200)] transition-all cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Mobile Expanded Search */}
      {searchExpanded && (
        <div className="lg:hidden px-4 pb-4 border-t border-[var(--vn-border-subtle)] pt-3 animate-fade-in">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--vn-text-subtle)]" />
            <input
              type="text"
              placeholder="Search students, staff, fees..."
              className="w-full pl-10 pr-4 py-2.5 border border-[var(--vn-border-subtle)] rounded-xl bg-[var(--vn-surface-muted)] text-sm focus:outline-none focus:ring-2 focus:ring-[rgba(59,91,219,0.15)] focus:border-[var(--vn-color-primary-600)] focus:bg-white transition-all"
              autoFocus
            />
          </div>
        </div>
      )}
    </header>
  );
}
