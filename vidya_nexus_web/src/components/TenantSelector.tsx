import { Building2, MapPin, Calendar } from 'lucide-react';
import { useTenant } from '../contexts/TenantContext';

export default function TenantSelector() {
  const {
    organizations,
    branches,
    academicYears,
    selectedOrg,
    selectedBranch,
    selectedAcademicYear,
    setSelectedOrg,
    setSelectedBranch,
    setSelectedAcademicYear,
    loading,
  } = useTenant();

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
        Loading...
      </div>
    );
  }

  if (organizations.length === 0) {
    return (
      <div className="text-sm text-red-600">
        No organizations found. Please contact administrator.
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <Building2 className="w-4 h-4 text-gray-500" />
        <select
          value={selectedOrg?.id || ''}
          onChange={(e) => {
            const org = organizations.find((o) => o.id === e.target.value);
            setSelectedOrg(org || null);
          }}
          className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {organizations.map((org) => (
            <option key={org.id} value={org.id}>
              {org.name}
            </option>
          ))}
        </select>
      </div>

      {branches.length > 0 && (
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-500" />
          <select
            value={selectedBranch?.id || ''}
            onChange={(e) => {
              const branch = branches.find((b) => b.id === e.target.value);
              setSelectedBranch(branch || null);
            }}
            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {branches.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.name} ({branch.city})
              </option>
            ))}
          </select>
        </div>
      )}

      {academicYears.length > 0 && (
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-500" />
          <select
            value={selectedAcademicYear?.id || ''}
            onChange={(e) => {
              const year = academicYears.find((y) => y.id === e.target.value);
              setSelectedAcademicYear(year || null);
            }}
            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {academicYears.map((year) => (
              <option key={year.id} value={year.id}>
                {year.label} {year.is_active && '(Active)'}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
