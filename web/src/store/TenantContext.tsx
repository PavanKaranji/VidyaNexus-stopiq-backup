import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Organization {
  id: string;
  name: string;
  code: string;
}

interface Branch {
  id: string;
  org_id: string;
  name: string;
  code: string;
  city: string;
  state: string;
}

interface AcademicYear {
  id: string;
  org_id: string;
  branch_id: string;
  label: string;
  starts_on: string;
  ends_on: string;
  is_active: boolean;
}

interface TenantContextType {
  organizations: Organization[];
  branches: Branch[];
  academicYears: AcademicYear[];
  selectedOrg: Organization | null;
  selectedBranch: Branch | null;
  selectedAcademicYear: AcademicYear | null;
  setSelectedOrg: (org: Organization | null) => void;
  setSelectedBranch: (branch: Branch | null) => void;
  setSelectedAcademicYear: (year: AcademicYear | null) => void;
  loading: boolean;
  error: string | null;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export function TenantProvider({ children }: { children: ReactNode }) {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([]);
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [selectedAcademicYear, setSelectedAcademicYear] = useState<AcademicYear | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const mockOrganizations: Organization[] = [
    { id: 'org-1', name: 'Vidya Nexus Public School', code: 'VNPS' },
    { id: 'org-2', name: 'Vidya Nexus Residential School', code: 'VNRS' },
  ];

  const mockBranches: Branch[] = [
    { id: 'branch-1', org_id: 'org-1', name: 'Central Campus', code: 'CC', city: 'Bengaluru', state: 'Karnataka' },
    { id: 'branch-2', org_id: 'org-1', name: 'North Campus', code: 'NC', city: 'Mysuru', state: 'Karnataka' },
    { id: 'branch-3', org_id: 'org-2', name: 'Residential Campus', code: 'RC', city: 'Hyderabad', state: 'Telangana' },
  ];

  const mockAcademicYears: AcademicYear[] = [
    {
      id: 'year-1',
      org_id: 'org-1',
      branch_id: 'branch-1',
      label: '2024-2025',
      starts_on: '2024-06-01',
      ends_on: '2025-03-31',
      is_active: true,
    },
    {
      id: 'year-2',
      org_id: 'org-1',
      branch_id: 'branch-2',
      label: '2024-2025',
      starts_on: '2024-06-01',
      ends_on: '2025-03-31',
      is_active: true,
    },
    {
      id: 'year-3',
      org_id: 'org-2',
      branch_id: 'branch-3',
      label: '2024-2025',
      starts_on: '2024-06-01',
      ends_on: '2025-03-31',
      is_active: true,
    },
  ];

  useEffect(() => {
    setLoading(true);
    try {
      setOrganizations(mockOrganizations);
      const savedOrgId = localStorage.getItem('selectedOrgId');
      const defaultOrg = mockOrganizations.find((org) => org.id === savedOrgId) ?? mockOrganizations[0] ?? null;
      setSelectedOrg(defaultOrg);

      if (defaultOrg) {
        const availableBranches = mockBranches.filter((branch) => branch.org_id === defaultOrg.id);
        setBranches(availableBranches);
        const savedBranchId = localStorage.getItem('selectedBranchId');
        const defaultBranch = availableBranches.find((branch) => branch.id === savedBranchId) ?? availableBranches[0] ?? null;
        setSelectedBranch(defaultBranch);

        if (defaultBranch) {
          const availableYears = mockAcademicYears.filter(
            (year) => year.org_id === defaultOrg.id && year.branch_id === defaultBranch.id
          );
          setAcademicYears(availableYears);
          setSelectedAcademicYear(availableYears.find((year) => year.is_active) ?? availableYears[0] ?? null);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tenant data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedOrg) {
      localStorage.setItem('selectedOrgId', selectedOrg.id);
      const availableBranches = mockBranches.filter((branch) => branch.org_id === selectedOrg.id);
      setBranches(availableBranches);
      const savedBranchId = localStorage.getItem('selectedBranchId');
      const defaultBranch = availableBranches.find((branch) => branch.id === savedBranchId) ?? availableBranches[0] ?? null;
      setSelectedBranch(defaultBranch);
      if (!defaultBranch) {
        setAcademicYears([]);
        setSelectedAcademicYear(null);
      }
    }
  }, [selectedOrg]);

  useEffect(() => {
    if (selectedOrg && selectedBranch) {
      localStorage.setItem('selectedBranchId', selectedBranch.id);
      const availableYears = mockAcademicYears.filter(
        (year) => year.org_id === selectedOrg.id && year.branch_id === selectedBranch.id
      );
      setAcademicYears(availableYears);
      setSelectedAcademicYear(availableYears.find((year) => year.is_active) ?? availableYears[0] ?? null);
    }
  }, [selectedOrg, selectedBranch]);

  return (
    <TenantContext.Provider
      value={{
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
        error,
      }}
    >
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
}
