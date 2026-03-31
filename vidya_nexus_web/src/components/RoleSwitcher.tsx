import { ALL_ROLES, Role } from '../auth/roles';

interface RoleSwitcherProps {
  currentRole: Role;
  onRoleChange: (role: Role) => void;
}

export default function RoleSwitcher({ currentRole, onRoleChange }: RoleSwitcherProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-white rounded-lg shadow-xl p-4 border border-gray-200">
        <p className="text-xs font-medium text-gray-500 mb-2">Developer Mode: Switch Role</p>
        <div className="flex gap-2">
          {ALL_ROLES.map((role) => (
            <button
              key={role}
              onClick={() => onRoleChange(role)}
              className={`
                px-3 py-2 rounded-lg text-xs font-medium transition-all
                ${currentRole === role ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}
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
