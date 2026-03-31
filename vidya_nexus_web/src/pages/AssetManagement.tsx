import { useMemo, useState } from 'react';
import {
  Archive,
  ArrowUpRight,
  BadgeCheck,
  BellRing,
  Building2,
  CalendarClock,
  PieChart,
  ClipboardList,
  Download,
  FileSpreadsheet,
  Filter,
  Library,
  MapPin,
  PackageSearch,
  Plus,
  QrCode,
  RefreshCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Tag,
  Upload,
  Users,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import Card from '../components/Card';
import DataTable, { Column } from '../components/management/DataTable';
import {
  assets,
  assetBorrowLogs,
  assetMaintenanceRecords,
  assetTransactions,
} from '../data/mockData';
import {
  AssetBorrowLog,
  AssetMaintenanceRecord,
  AssetRecord,
  AssetStatus,
  AssetTransactionRecord,
  BorrowStatus,
  MaintenanceStatus,
  TransactionType,
} from '../types';
import { formatCurrency, formatDate, classNames } from '../lib/utils';
import { useAuth } from '../auth/useAuth';

type AssetTab = 'registry' | 'usage' | 'maintenance' | 'financial';

const statusColors: Record<AssetStatus, string> = {
  Active: 'bg-[#20C997]/10 text-[#0F5132] border-[#20C997]/40',
  'Under Service': 'bg-[#FFC107]/10 text-[#7A5D00] border-[#FFC107]/40',
  Disposed: 'bg-[#DC3545]/10 text-[#842029] border-[#DC3545]/40',
};

const borrowStatusColors: Record<BorrowStatus, string> = {
  Borrowed: 'bg-blue-100 text-blue-700 border-blue-200',
  Returned: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  Overdue: 'bg-red-100 text-red-700 border-red-200',
};

const maintenanceStatusColors: Record<MaintenanceStatus, string> = {
  Scheduled: 'bg-blue-100 text-blue-700 border-blue-200',
  Completed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  Delayed: 'bg-amber-100 text-amber-700 border-amber-200',
};

const transactionTypeColors: Record<TransactionType, string> = {
  Purchase: 'bg-blue-100 text-blue-700 border-blue-200',
  Service: 'bg-amber-100 text-amber-700 border-amber-200',
  Replacement: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  Disposal: 'bg-rose-100 text-rose-700 border-rose-200',
};

const TAB_CONFIG: Array<{ id: AssetTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'registry', label: 'Asset Registry', icon: PackageSearch },
  { id: 'usage', label: 'Borrow & Usage Logs', icon: ClipboardList },
  { id: 'maintenance', label: 'Maintenance & Service', icon: RefreshCcw },
  { id: 'financial', label: 'Financial & Invoice Records', icon: FileSpreadsheet },
];

const PAGE_SIZE = 6;

const STATUS_FILTERS: Array<{ label: string; value: AssetStatus | 'All' }> = [
  { label: 'All Statuses', value: 'All' },
  { label: 'Active', value: 'Active' },
  { label: 'Under Service', value: 'Under Service' },
  { label: 'Disposed', value: 'Disposed' },
];

const CATEGORIES = Array.from(new Set(assets.map((asset) => asset.category)));

export default function AssetManagement() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<AssetTab>('registry');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<AssetStatus | 'All'>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [departmentFilter, setDepartmentFilter] = useState<string>('All');
  const [sortKey, setSortKey] = useState<string>('assetId');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const [usageSortKey, setUsageSortKey] = useState<string>('borrowDate');
  const [usageSortDirection, setUsageSortDirection] = useState<'asc' | 'desc'>('desc');
  const [usagePage, setUsagePage] = useState(1);
  const [maintenanceSortKey, setMaintenanceSortKey] = useState<string>('nextDueDate');
  const [maintenanceSortDirection, setMaintenanceSortDirection] = useState<'asc' | 'desc'>('asc');
  const [maintenancePage, setMaintenancePage] = useState(1);
  const [financialSortKey, setFinancialSortKey] = useState<string>('date');
  const [financialSortDirection, setFinancialSortDirection] = useState<'asc' | 'desc'>('desc');
  const [financialPage, setFinancialPage] = useState(1);

  const role = user?.role ?? 'Principal';

  const canManageRegistry = ['NonTeachingStaff', 'LabInstructor', 'Librarian'].includes(role);
  const canBulkImport = ['NonTeachingStaff', 'Principal'].includes(role);
  const canManageUsage = ['NonTeachingStaff', 'LabInstructor', 'Librarian'].includes(role);
  const canManageMaintenance = ['NonTeachingStaff', 'Accountant'].includes(role);
  const canManageFinancial = role === 'Accountant';
  const canViewFinancial = ['Accountant', 'Principal', 'NonTeachingStaff'].includes(role);

  const departments = useMemo(
    () => ['All', ...Array.from(new Set(assets.map((asset) => asset.department)))],
    []
  );

  const filteredAssets = useMemo(() => {
    const base = assets.filter((asset) => {
      const matchesSearch =
        !searchQuery ||
        asset.assetId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.assignedTo?.toLowerCase().includes(searchQuery.toLowerCase() ?? '');
      const matchesStatus = statusFilter === 'All' || asset.status === statusFilter;
      const matchesCategory = categoryFilter === 'All' || asset.category === categoryFilter;
      const matchesDepartment = departmentFilter === 'All' || asset.department === departmentFilter;
      return matchesSearch && matchesStatus && matchesCategory && matchesDepartment;
    });

    const sorted = [...base].sort((a, b) => {
      const direction = sortDirection === 'asc' ? 1 : -1;
      const valueA = (a as Record<string, unknown>)[sortKey];
      const valueB = (b as Record<string, unknown>)[sortKey];

      if (typeof valueA === 'number' && typeof valueB === 'number') {
        return (valueA - valueB) * direction;
      }

      return String(valueA ?? '')
        .localeCompare(String(valueB ?? ''), undefined, { numeric: true })
        .valueOf() * direction;
    });

    return sorted;
  }, [searchQuery, statusFilter, categoryFilter, departmentFilter, sortKey, sortDirection]);

  const paginatedAssets = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredAssets.slice(start, start + PAGE_SIZE);
  }, [filteredAssets, page]);

  const assetColumns: Column<AssetRecord>[] = [
    {
      key: 'assetId',
      label: 'Asset ID',
      sortable: true,
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-gray-800">{row.assetId}</span>
          <span className="text-sm text-gray-500">{row.serialNumber ?? '—'}</span>
        </div>
      ),
    },
    {
      key: 'name',
      label: 'Asset Name',
      sortable: true,
      className: 'min-w-[220px]',
      render: (row) => (
        <div>
          <p className="font-semibold text-gray-900">{row.name}</p>
          <p className="text-sm text-gray-500 flex items-center gap-2">
            <Tag className="w-4 h-4 text-blue-500" />
            {row.category}
          </p>
        </div>
      ),
    },
    {
      key: 'department',
      label: 'Department / Location',
      render: (row) => (
        <div className="space-y-1">
          <p className="text-sm font-semibold text-gray-800 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-slate-500" />
            {row.department}
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-slate-400" />
            {row.location}
          </p>
        </div>
      ),
    },
    {
      key: 'assignedTo',
      label: 'Custodian',
      render: (row) => (
        <div className="space-y-1">
          <p className="text-sm font-semibold text-gray-800 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-500" />
            {row.assignedTo ?? '—'}
          </p>
          <p className="text-xs text-gray-500">{row.assignedRole ?? 'Unassigned'}</p>
        </div>
      ),
    },
    {
      key: 'purchaseDate',
      label: 'Purchase / Value',
      sortable: true,
      render: (row) => (
        <div className="space-y-1">
          <p className="text-sm font-semibold text-gray-800">{formatDate(row.purchaseDate)}</p>
          <p className="text-xs text-gray-500">{formatCurrency(row.value)}</p>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => (
        <div className="flex flex-col gap-2">
          <span className={classNames('inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border', statusColors[row.status])}>
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            {row.status}
          </span>
          <span className="text-xs text-gray-500 flex items-center gap-1">
            <CalendarClock className="w-4 h-4 text-slate-400" />
            Next: {row.nextMaintenance ? formatDate(row.nextMaintenance) : 'Not set'}
          </span>
        </div>
      ),
    },
  ];

  const usageColumns: Column<AssetBorrowLog>[] = [
    { key: 'logId', label: 'Log ID', sortable: true },
    {
      key: 'assetName',
      label: 'Asset',
      className: 'min-w-[200px]',
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-gray-800">{row.assetName}</span>
          <span className="text-xs text-gray-500">{row.assetId}</span>
        </div>
      ),
    },
    {
      key: 'borrower',
      label: 'Borrower',
      render: (row) => (
        <div className="space-y-1">
          <span className="text-sm font-semibold text-gray-800">{row.borrower}</span>
          <span className="text-xs text-gray-500">{row.role}</span>
        </div>
      ),
    },
    {
      key: 'borrowDate',
      label: 'Borrow / Return',
      sortable: true,
      render: (row) => (
        <div className="space-y-1">
          <p className="text-sm text-gray-700">Borrowed: {formatDate(row.borrowDate)}</p>
          <p className="text-xs text-gray-500">Due: {formatDate(row.expectedReturnDate)}</p>
          {row.actualReturnDate && <p className="text-xs text-emerald-600">Returned: {formatDate(row.actualReturnDate)}</p>}
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status / Condition',
      sortable: true,
      render: (row) => (
        <div className="space-y-2">
          <span className={classNames('inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border', borrowStatusColors[row.status])}>
            {row.status}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-gray-600">
            <ShieldCheck className="w-4 h-4 text-blue-500" />
            Condition: {row.condition}
          </span>
        </div>
      ),
    },
    {
      key: 'notes',
      label: 'Notes',
      className: 'min-w-[200px]',
      render: (row) => <p className="text-sm text-gray-600">{row.notes ?? '—'}</p>,
    },
  ];

  const sortedUsage = useMemo(() => {
    const sorted = [...assetBorrowLogs].sort((a, b) => {
      const direction = usageSortDirection === 'asc' ? 1 : -1;
      const valueA = (a as Record<string, unknown>)[usageSortKey];
      const valueB = (b as Record<string, unknown>)[usageSortKey];
      return String(valueA ?? '').localeCompare(String(valueB ?? ''), undefined, { numeric: true }) * direction;
    });
    return sorted;
  }, [usageSortDirection, usageSortKey]);

  const paginatedUsage = useMemo(() => {
    const start = (usagePage - 1) * PAGE_SIZE;
    return sortedUsage.slice(start, start + PAGE_SIZE);
  }, [sortedUsage, usagePage]);

  const maintenanceColumns: Column<AssetMaintenanceRecord>[] = [
    {
      key: 'assetName',
      label: 'Asset',
      className: 'min-w-[200px]',
      render: (row) => (
        <div>
          <p className="font-semibold text-gray-800">{row.assetName}</p>
          <p className="text-xs text-gray-500">{row.assetId}</p>
        </div>
      ),
    },
    {
      key: 'lastServiceDate',
      label: 'Last / Next Service',
      sortable: true,
      render: (row) => (
        <div className="space-y-1">
          <p className="text-sm text-gray-700">Last: {formatDate(row.lastServiceDate)}</p>
          <p className="text-xs text-gray-500 flex items-center gap-1">
            <CalendarClock className="w-4 h-4 text-slate-400" />
            Next: {formatDate(row.nextDueDate)}
          </p>
        </div>
      ),
    },
    {
      key: 'vendor',
      label: 'Vendor / Frequency',
      render: (row) => (
        <div className="space-y-1">
          <p className="text-sm font-semibold text-gray-800">{row.vendor}</p>
          <p className="text-xs text-gray-500">{row.frequency}</p>
        </div>
      ),
    },
    {
      key: 'cost',
      label: 'Cost',
      sortable: true,
      render: (row) => <span className="text-sm font-semibold text-gray-800">{formatCurrency(row.cost)}</span>,
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => (
        <div className="space-y-2">
          <span className={classNames('inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border', maintenanceStatusColors[row.status])}>
            {row.status}
          </span>
          <p className="text-xs text-gray-500">{row.notes}</p>
        </div>
      ),
    },
  ];

  const sortedMaintenance = useMemo(() => {
    const sorted = [...assetMaintenanceRecords].sort((a, b) => {
      const direction = maintenanceSortDirection === 'asc' ? 1 : -1;
      const valueA = (a as Record<string, unknown>)[maintenanceSortKey];
      const valueB = (b as Record<string, unknown>)[maintenanceSortKey];
      return String(valueA ?? '').localeCompare(String(valueB ?? ''), undefined, { numeric: true }) * direction;
    });
    return sorted;
  }, [maintenanceSortDirection, maintenanceSortKey]);

  const paginatedMaintenance = useMemo(() => {
    const start = (maintenancePage - 1) * PAGE_SIZE;
    return sortedMaintenance.slice(start, start + PAGE_SIZE);
  }, [sortedMaintenance, maintenancePage]);

  const financialColumns: Column<AssetTransactionRecord>[] = [
    {
      key: 'transactionId',
      label: 'Transaction',
      sortable: true,
      render: (row) => (
        <div>
          <p className="font-semibold text-gray-800">{row.transactionId}</p>
          <p className="text-xs text-gray-500">{row.type}</p>
        </div>
      ),
    },
    {
      key: 'assetName',
      label: 'Asset',
      className: 'min-w-[200px]',
      render: (row) => (
        <div>
          <p className="font-semibold text-gray-800">{row.assetName}</p>
          <p className="text-xs text-gray-500">{row.assetId}</p>
        </div>
      ),
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
      render: (row) => formatDate(row.date),
    },
    {
      key: 'vendor',
      label: 'Vendor',
      render: (row) => (
        <div className="space-y-1">
          <p className="text-sm font-semibold text-gray-800">{row.vendor}</p>
          <p className="text-xs text-gray-500">{row.remarks ?? '—'}</p>
        </div>
      ),
    },
    {
      key: 'amount',
      label: 'Amount',
      sortable: true,
      render: (row) => <span className="text-sm font-semibold text-gray-800">{formatCurrency(row.amount)}</span>,
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => (
        <div className="flex flex-col gap-2">
          <span className={classNames('inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border', transactionTypeColors[row.type])}>
            {row.type}
          </span>
          <span
            className={classNames(
              'inline-flex items-center justify-center rounded-md px-2 py-1 text-[11px] font-semibold uppercase tracking-wide',
              row.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
            )}
          >
            {row.status}
          </span>
        </div>
      ),
    },
  ];

  const sortedFinancial = useMemo(() => {
    const sorted = [...assetTransactions].sort((a, b) => {
      const direction = financialSortDirection === 'asc' ? 1 : -1;
      const valueA = (a as Record<string, unknown>)[financialSortKey];
      const valueB = (b as Record<string, unknown>)[financialSortKey];
      return String(valueA ?? '').localeCompare(String(valueB ?? ''), undefined, { numeric: true }) * direction;
    });
    return sorted;
  }, [financialSortDirection, financialSortKey]);

  const paginatedFinancial = useMemo(() => {
    const start = (financialPage - 1) * PAGE_SIZE;
    return sortedFinancial.slice(start, start + PAGE_SIZE);
  }, [sortedFinancial, financialPage]);

  const totalAssetValue = useMemo(() => assets.reduce((sum, asset) => sum + asset.value, 0), []);
  const activeAssets = assets.filter((asset) => asset.status === 'Active').length;
  const underServiceAssets = assets.filter((asset) => asset.status === 'Under Service').length;
  const disposedAssets = assets.filter((asset) => asset.status === 'Disposed').length;

  const overdueMaintenance = assetMaintenanceRecords.filter((record) => record.status === 'Delayed').length;
  const upcomingMaintenance = assetMaintenanceRecords.filter((record) => record.status === 'Scheduled').length;
  const pendingFinancial = assetTransactions.filter((transaction) => transaction.status === 'Pending').length;

  const renderSummaryCards = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      <Card className="bg-gradient-to-br from-blue-50 via-white to-white border border-blue-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-blue-600">Total Asset Value</p>
            <p className="text-2xl font-semibold text-slate-900 mt-1">{formatCurrency(totalAssetValue)}</p>
            <p className="text-xs text-slate-500 mt-2 flex items-center gap-2">
              <ArrowUpRight className="w-4 h-4 text-blue-500" />
              {assets.length} assets tracked
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-blue-600/10 flex items-center justify-center">
            <PackageSearch className="w-7 h-7 text-blue-600" />
          </div>
        </div>
      </Card>
      <Card className="border border-emerald-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-emerald-600">Active Assets</p>
            <p className="text-2xl font-semibold text-slate-900 mt-1">{activeAssets}</p>
            <p className="text-xs text-slate-500 mt-2">{underServiceAssets} assets currently under service</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-emerald-600/10 flex items-center justify-center">
            <BadgeCheck className="w-7 h-7 text-emerald-600" />
          </div>
        </div>
      </Card>
      <Card className="border border-amber-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-amber-600">Maintenance Alerts</p>
            <p className="text-2xl font-semibold text-slate-900 mt-1">{overdueMaintenance}</p>
            <p className="text-xs text-slate-500 mt-2">{upcomingMaintenance} services scheduled</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center">
            <BellRing className="w-7 h-7 text-amber-500" />
          </div>
        </div>
      </Card>
      <Card className="border border-rose-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-rose-600">Financial Pending</p>
            <p className="text-2xl font-semibold text-slate-900 mt-1">{pendingFinancial}</p>
            <p className="text-xs text-slate-500 mt-2">{disposedAssets} assets disposed in log</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 flex items-center justify-center">
            <FileSpreadsheet className="w-7 h-7 text-rose-500" />
          </div>
        </div>
      </Card>
    </div>
  );

  const renderRegistry = () => (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 flex items-center justify-center">
              <PackageSearch className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Asset Registry</h2>
              <p className="text-sm text-slate-500">Comprehensive catalog of all tangible and intangible school assets</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {canManageRegistry && (
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700">
                <Plus className="w-4 h-4" />
                Add Asset
              </button>
            )}
            {canBulkImport && (
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-200 text-blue-600 text-sm font-medium hover:bg-blue-50">
                <Upload className="w-4 h-4" />
                Bulk Import
              </button>
            )}
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mt-6">
          <div className="lg:col-span-2 flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80">
            <Search className="w-5 h-5 text-slate-500" />
            <input
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setPage(1);
              }}
              className="w-full bg-transparent focus:outline-none text-sm"
              placeholder="Search by asset ID, name, or custodian"
            />
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200">
            <Filter className="w-5 h-5 text-slate-500" />
            <select
              className="w-full bg-transparent focus:outline-none text-sm"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value as AssetStatus | 'All');
                setPage(1);
              }}
            >
              {STATUS_FILTERS.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200">
            <Tag className="w-5 h-5 text-slate-500" />
            <select
              className="w-full bg-transparent focus:outline-none text-sm"
              value={categoryFilter}
              onChange={(event) => {
                setCategoryFilter(event.target.value);
                setPage(1);
              }}
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200">
            <Building2 className="w-5 h-5 text-slate-500" />
            <select
              className="w-full bg-transparent focus:outline-none text-sm"
              value={departmentFilter}
              onChange={(event) => {
                setDepartmentFilter(event.target.value);
                setPage(1);
              }}
            >
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      <DataTable
        columns={assetColumns}
        data={paginatedAssets}
        sortKey={sortKey}
        sortDirection={sortDirection}
        onSort={(key) => {
          if (sortKey === key) {
            setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
          } else {
            setSortKey(key);
            setSortDirection('asc');
          }
        }}
        page={page}
        pageSize={PAGE_SIZE}
        total={filteredAssets.length}
        onPageChange={setPage}
        emptyMessage="No assets match the current filters"
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-2 border border-blue-100">
          <div className="flex items-center gap-3 mb-4">
            <PieChart className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-slate-900">Asset Distribution Overview</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-blue-50/60 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wide text-blue-600 font-semibold">By Type</p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between text-sm text-slate-700">
                  <span>Tangible</span>
                  <span className="font-semibold">{
                    assets.filter((asset) => asset.type === 'Tangible').length
                  }</span>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-700">
                  <span>Intangible</span>
                  <span className="font-semibold">{
                    assets.filter((asset) => asset.type === 'Intangible').length
                  }</span>
                </div>
              </div>
            </div>
            <div className="bg-emerald-50/60 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wide text-emerald-600 font-semibold">Condition Snapshot</p>
              <div className="mt-3">
                <div className="relative h-2 w-full rounded-full bg-emerald-100">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-emerald-500"
                    style={{ width: `${(activeAssets / assets.length) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  {activeAssets} active, {underServiceAssets} in service, {disposedAssets} disposed
                </p>
              </div>
            </div>
            <div className="bg-amber-50/70 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wide text-amber-600 font-semibold">Compliance</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" /> 94% assets have valid warranty
                </li>
                <li className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-500" /> 3 assets pending document upload
                </li>
              </ul>
            </div>
          </div>
        </Card>

        <Card className="border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <QrCode className="w-5 h-5 text-blue-600" /> Smart Asset Utilities
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600/10 text-blue-600">1</span>
              <span>Generate QR tags instantly for lab and library checkouts.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600/10 text-emerald-600">2</span>
              <span>Auto conflict alerts prevent double-booking of critical assets.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/10 text-amber-600">3</span>
              <span>Depreciation tracker available for finance-ready reporting.</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );

  const renderUsage = () => (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 flex items-center justify-center">
              <ClipboardList className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Borrow & Usage Logs</h2>
              <p className="text-sm text-slate-500">Track borrow requests, returns, condition updates, and replacement flags</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {canManageUsage && (
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700">
                <Plus className="w-4 h-4" />
                Add Borrow Entry
              </button>
            )}
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50">
              <Download className="w-4 h-4" />
              Export Logs
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-blue-100 bg-blue-50/70">
            <ShieldAlert className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-sm font-semibold text-slate-900">Live Alerts</p>
              <p className="text-xs text-slate-500">Automatic overdue notifications sent to custodians</p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-emerald-100 bg-emerald-50/70">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <div>
              <p className="text-sm font-semibold text-slate-900">Condition Logs</p>
              <p className="text-xs text-slate-500">Librarian & Lab Instructor capture asset health at return</p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-amber-100 bg-amber-50/70">
            <Archive className="w-5 h-5 text-amber-600" />
            <div>
              <p className="text-sm font-semibold text-slate-900">Historical Trail</p>
              <p className="text-xs text-slate-500">Every borrow action timestamped for compliance audits</p>
            </div>
          </div>
        </div>
      </Card>

      <DataTable
        columns={usageColumns}
        data={paginatedUsage}
        sortKey={usageSortKey}
        sortDirection={usageSortDirection}
        onSort={(key) => {
          if (usageSortKey === key) {
            setUsageSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
          } else {
            setUsageSortKey(key);
            setUsageSortDirection('asc');
          }
        }}
        page={usagePage}
        pageSize={PAGE_SIZE}
        total={assetBorrowLogs.length}
        onPageChange={setUsagePage}
        emptyMessage="No borrow logs recorded yet"
      />

      <Card className="border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" /> Role-based actions
        </h3>
        <div className="grid sm:grid-cols-2 gap-4 mt-4 text-sm text-slate-600">
          <div className="bg-blue-50/80 rounded-xl p-4">
            <p className="text-sm font-semibold text-blue-700">Librarian & Lab Instructor</p>
            <ul className="mt-2 list-disc list-inside space-y-1">
              <li>Approve borrow requests and mark returns</li>
              <li>Capture condition (good / damaged / replaced)</li>
              <li>Trigger replacement tickets for accountant</li>
            </ul>
          </div>
          <div className="bg-slate-50 rounded-xl p-4">
            <p className="text-sm font-semibold text-slate-800">Accountant Notifications</p>
            <ul className="mt-2 list-disc list-inside space-y-1">
              <li>Auto alerts on damage entries requiring invoices</li>
              <li>Replacement requests linked to financial log</li>
              <li>Export-ready borrowing history for audit</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderMaintenance = () => (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 flex items-center justify-center">
              <RefreshCcw className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Maintenance & Service Schedule</h2>
              <p className="text-sm text-slate-500">Plan, monitor, and audit asset servicing lifecycle with vendor accountability</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {canManageMaintenance && (
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700">
                <Plus className="w-4 h-4" />
                Schedule Service
              </button>
            )}
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50">
              <Upload className="w-4 h-4" />
              Bulk Upload
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-4">
            <p className="text-xs uppercase tracking-wide text-blue-600 font-semibold">Auto reminders</p>
            <p className="text-sm text-slate-600 mt-2">
              Email & SMS nudges reach custodians 7 days before the due date.
            </p>
          </div>
          <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-4">
            <p className="text-xs uppercase tracking-wide text-emerald-600 font-semibold">Recurring plans</p>
            <p className="text-sm text-slate-600 mt-2">
              Configure monthly, quarterly, and annual service cycles with vendor SLAs.
            </p>
          </div>
          <div className="bg-amber-50/70 border border-amber-100 rounded-xl p-4">
            <p className="text-xs uppercase tracking-wide text-amber-600 font-semibold">History trail</p>
            <p className="text-sm text-slate-600 mt-2">
              Expand rows to audit every service action, notes, and supporting invoices.
            </p>
          </div>
        </div>
      </Card>

      <DataTable
        columns={maintenanceColumns}
        data={paginatedMaintenance}
        sortKey={maintenanceSortKey}
        sortDirection={maintenanceSortDirection}
        onSort={(key) => {
          if (maintenanceSortKey === key) {
            setMaintenanceSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
          } else {
            setMaintenanceSortKey(key);
            setMaintenanceSortDirection('asc');
          }
        }}
        page={maintenancePage}
        pageSize={PAGE_SIZE}
        total={assetMaintenanceRecords.length}
        onPageChange={setMaintenancePage}
        emptyMessage="No maintenance records captured yet"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <CalendarClock className="w-5 h-5 text-blue-600" /> Upcoming Service Milestones
          </h3>
          <div className="mt-4 space-y-3">
            {assetMaintenanceRecords.slice(0, 4).map((record) => (
              <div
                key={record.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-xl border border-slate-100 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{record.assetName}</p>
                  <p className="text-xs text-slate-500">Vendor: {record.vendor}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={classNames('inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border', maintenanceStatusColors[record.status])}>
                    {record.status}
                  </span>
                  <span className="text-sm font-semibold text-slate-800">Due {formatDate(record.nextDueDate)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <Library className="w-5 h-5 text-blue-600" /> Compliance Center
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500 mt-0.5" /> Service completion auto-updates asset status and audit trail.
            </li>
            <li className="flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-500 mt-0.5" /> Escalations raised to Principal/Admin when service is overdue.
            </li>
            <li className="flex items-start gap-2">
              <Tag className="w-4 h-4 text-blue-500 mt-0.5" /> Attach compliance documents, warranties, and service invoices.
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );

  const renderFinancial = () => (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 flex items-center justify-center">
              <FileSpreadsheet className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Financial & Invoice Records</h2>
              <p className="text-sm text-slate-500">Accountant-exclusive ledger for purchases, services, replacements, and disposals</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {canManageFinancial && (
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700">
                <Plus className="w-4 h-4" />
                Add Transaction
              </button>
            )}
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50">
              <Download className="w-4 h-4" />
              Export Reports
            </button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        <div className="xl:col-span-3">
          {canViewFinancial ? (
            <DataTable
              columns={financialColumns}
              data={paginatedFinancial}
              sortKey={financialSortKey}
              sortDirection={financialSortDirection}
              onSort={(key) => {
                if (financialSortKey === key) {
                  setFinancialSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
                } else {
                  setFinancialSortKey(key);
                  setFinancialSortDirection('asc');
                }
              }}
              page={financialPage}
              pageSize={PAGE_SIZE}
              total={assetTransactions.length}
              onPageChange={setFinancialPage}
              emptyMessage="No financial transactions logged yet"
            />
          ) : (
            <Card className="border border-amber-200 bg-amber-50/60">
              <p className="text-sm text-amber-700">
                Financial ledger visibility is restricted to the Accountant and Principal/Admin roles.
              </p>
            </Card>
          )}
        </div>
        <div className="space-y-4">
          <Card className="border border-blue-100 bg-blue-50/70">
            <h3 className="text-base font-semibold text-blue-700">Quick Accountant Actions</h3>
            <ul className="mt-3 space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <FileSpreadsheet className="w-4 h-4 text-blue-500 mt-0.5" /> Generate service invoices with one click
              </li>
              <li className="flex items-start gap-2">
                <Archive className="w-4 h-4 text-blue-500 mt-0.5" /> Log asset replacement cost and attach supplier bills
              </li>
              <li className="flex items-start gap-2">
                <Tag className="w-4 h-4 text-blue-500 mt-0.5" /> Tag asset disposal and archive supporting certificates
              </li>
            </ul>
          </Card>
          <Card className="border border-slate-200">
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" /> Shared Visibility
            </h3>
            <p className="text-sm text-slate-600 mt-2">
              Non-Teaching Staff can view ledger entries for audit readiness while Accountant retains full C.R.U.D rights.
            </p>
          </Card>
          <Card className="border border-emerald-100 bg-emerald-50/70">
            <h3 className="text-base font-semibold text-emerald-700 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Automated Logs
            </h3>
            <p className="text-sm text-emerald-700 mt-2">
              Every transaction is timestamped with the acting role ensuring transparent audit trails.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Operations' },
          { label: 'Asset Management', current: true },
        ]}
      />

      {renderSummaryCards()}

      <Card className="border border-slate-200">
        <div className="flex flex-wrap gap-3">
          {TAB_CONFIG.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={classNames(
                  'inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-all duration-200',
                  isActive
                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600'
                )}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </Card>

      {activeTab === 'registry' && renderRegistry()}
      {activeTab === 'usage' && renderUsage()}
      {activeTab === 'maintenance' && renderMaintenance()}
      {activeTab === 'financial' && renderFinancial()}
    </div>
  );
}
