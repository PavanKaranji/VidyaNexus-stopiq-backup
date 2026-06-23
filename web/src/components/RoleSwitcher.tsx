import { ALL_ROLES, Role } from '../auth/roles';

interface RoleSwitcherProps {
  currentRole: Role;
  onRoleChange: (role: Role) => void;
}

export default function RoleSwitcher({ currentRole, onRoleChange }: RoleSwitcherProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-white rounded-2xl shadow-[var(--vn-shadow-overlay)] p-4 border border-[var(--vn-border-subtle)]">
        <p className="text-xs font-semibold text-[var(--vn-text-muted)] mb-2 uppercase tracking-wider">Developer Mode</p>
        <div className="flex gap-2 flex-wrap">
          {ALL_ROLES.map((role) => (
            <button
              key={role}
              onClick={() => onRoleChange(role)}
              className={`
                px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200
                ${currentRole === role
                  ? 'bg-[var(--vn-color-primary-700)] text-white shadow-[var(--vn-shadow-button)]'
                  : 'bg-[var(--vn-surface-muted)] text-[var(--vn-text-muted)] hover:bg-[var(--vn-color-primary-50)] hover:text-[var(--vn-color-primary-700)]'
                }
              `}
            >
              {role.replace(/([A-Z])/g, ' $1').trim()}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
