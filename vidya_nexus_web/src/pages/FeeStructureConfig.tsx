import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Bell,
  Briefcase,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  DollarSign,
  FileDown,
  Filter,
  PieChart,
  Plus,
  RefreshCw,
  Save,
  Search,
  Send,
  Upload,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import Card from '../components/Card';
import Toast, { ToastType } from '../components/Toast';
import { useAuth } from '../auth/useAuth';

interface FeeCollectionRow {
  id: string;
  admissionNo: string;
  studentName: string;
  avatarColor: string;
  parentPhone: string;
  academicYear: string;
  className: string;
  feeCategory: string;
  amount: number;
  amountPaid: number;
  dueDate: string;
}

type FeeCollectionStatus = 'Paid' | 'Pending' | 'Overdue';

interface FeeStructureRow {
  id: string;
  category: string;
  amount: number;
  dueDate: string;
  applicableTo: string[];
  type: 'academic' | 'non-academic';
  subFees?: FeeStructureRow[];
}

interface TransactionRow {
  id: string;
  type: 'Receivable' | 'Payable';
  category: 'Fee' | 'Salary' | 'Expense';
  recipient: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Due';
  date: string;
  notes?: string;
}

type NewEntryType = 'receivable' | 'salary' | 'expense';

type TabId = 'collection' | 'structure' | 'entry' | 'transactions' | 'reports';

type ActiveTab = Extract<TabId, 'collection' | 'structure' | 'entry' | 'transactions' | 'reports'>;

const feeCategories = ['Tuition Fee', 'Transport Fee', 'Lab Fee', 'Activity Fee', 'Library Fee'];

const initialCollectionRows: FeeCollectionRow[] = [
  {
    id: 'FC-1001',
    admissionNo: 'AD-2451',
    studentName: 'Aarav Sharma',
    avatarColor: 'bg-blue-500',
    parentPhone: '+91 98765 43210',
    academicYear: '2024-2025',
    className: 'Class 10 - A',
    feeCategory: 'Tuition Fee',
    amount: 50000,
    amountPaid: 42000,
    dueDate: '2024-09-15',
  },
  {
    id: 'FC-1002',
    admissionNo: 'AD-2365',
    studentName: 'Diya Patel',
    avatarColor: 'bg-green-500',
    parentPhone: '+91 98564 12745',
    academicYear: '2024-2025',
    className: 'Class 9 - B',
    feeCategory: 'Transport Fee',
    amount: 12000,
    amountPaid: 12000,
    dueDate: '2024-08-25',
  },
  {
    id: 'FC-1003',
    admissionNo: 'AD-2388',
    studentName: 'Rahul Menon',
    avatarColor: 'bg-purple-500',
    parentPhone: '+91 98450 12345',
    academicYear: '2024-2025',
    className: 'Class 12 - C',
    feeCategory: 'Lab Fee',
    amount: 8000,
    amountPaid: 0,
    dueDate: '2024-08-10',
  },
  {
    id: 'FC-1004',
    admissionNo: 'AD-2401',
    studentName: 'Suhani Rao',
    avatarColor: 'bg-amber-500',
    parentPhone: '+91 98740 54123',
    academicYear: '2024-2025',
    className: 'Class 11 - A',
    feeCategory: 'Tuition Fee',
    amount: 52000,
    amountPaid: 52000,
    dueDate: '2024-09-05',
  },
  {
    id: 'FC-1005',
    admissionNo: 'AD-2391',
    studentName: 'Ananya Gupta',
    avatarColor: 'bg-red-500',
    parentPhone: '+91 98987 65432',
    academicYear: '2024-2025',
    className: 'Class 8 - C',
    feeCategory: 'Activity Fee',
    amount: 6000,
    amountPaid: 2000,
    dueDate: '2024-08-18',
  },
];

const initialFeeStructure: FeeStructureRow[] = [
  {
    id: 'FS-1',
    category: 'Tuition Fee',
    amount: 50000,
    dueDate: '2024-04-30',
    applicableTo: ['Class 10', 'Class 11', 'Class 12'],
    type: 'academic',
    subFees: [
      {
        id: 'FS-1-1',
        category: 'Term 1',
        amount: 25000,
        dueDate: '2024-09-30',
        applicableTo: ['Class 10', 'Class 11', 'Class 12'],
        type: 'academic',
      },
      {
        id: 'FS-1-2',
        category: 'Term 2',
        amount: 25000,
        dueDate: '2025-02-28',
        applicableTo: ['Class 10', 'Class 11', 'Class 12'],
        type: 'academic',
      },
    ],
  },
  {
    id: 'FS-2',
    category: 'Transport Fee',
    amount: 12000,
    dueDate: '2024-06-10',
    applicableTo: ['Commuters'],
    type: 'non-academic',
  },
  {
    id: 'FS-3',
    category: 'Lab Fee',
    amount: 8000,
    dueDate: '2024-07-15',
    applicableTo: ['Science Stream'],
    type: 'academic',
  },
];

const initialTransactions: TransactionRow[] = [
  {
    id: 'TRX-9201',
    type: 'Receivable',
    category: 'Fee',
    recipient: 'Aarav Sharma',
    amount: 50000,
    status: 'Pending',
    date: '2024-08-01',
    notes: 'Awaiting parent confirmation',
  },
  {
    id: 'TRX-9202',
    type: 'Receivable',
    category: 'Fee',
    recipient: 'Diya Patel',
    amount: 12000,
    status: 'Paid',
    date: '2024-08-10',
    notes: 'Transport fee collected in cash',
  },
  {
    id: 'TRX-9203',
    type: 'Payable',
    category: 'Salary',
    recipient: 'Anil Kumar',
    amount: 48000,
    status: 'Due',
    date: '2024-08-31',
    notes: 'August payroll processing',
  },
  {
    id: 'TRX-9204',
    type: 'Payable',
    category: 'Expense',
    recipient: 'Bright Supplies',
    amount: 15000,
    status: 'Paid',
    date: '2024-07-20',
    notes: 'Stationery replenishment',
  },
];

const monthlyFinancials = [
  { month: 'Apr', income: 450000, expense: 320000 },
  { month: 'May', income: 470000, expense: 340000 },
  { month: 'Jun', income: 520000, expense: 360000 },
  { month: 'Jul', income: 580000, expense: 390000 },
  { month: 'Aug', income: 610000, expense: 420000 },
];

const expenditureCategories = [
  { label: 'Staff Salaries', amount: 310000 },
  { label: 'Utilities', amount: 82000 },
  { label: 'Maintenance', amount: 54000 },
  { label: 'Transport', amount: 46000 },
];

export default function FeeStructureConfig() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const [collectionRows, setCollectionRows] = useState<FeeCollectionRow[]>(initialCollectionRows);
  const [collectionSearch, setCollectionSearch] = useState('');
  const [collectionYear, setCollectionYear] = useState('2024-2025');
  const [collectionClass, setCollectionClass] = useState('All');
  const [collectionStatus, setCollectionStatus] = useState<'All' | FeeCollectionStatus>('All');
  const [dateStart, setDateStart] = useState('');
  const [dateEnd, setDateEnd] = useState('');
  const [selectedCollection, setSelectedCollection] = useState<Set<string>>(new Set());

  const [feeStructure, setFeeStructure] = useState<FeeStructureRow[]>(initialFeeStructure);
  const [expandedFees, setExpandedFees] = useState<Set<string>>(new Set());
  const [savingStructure, setSavingStructure] = useState(false);

  const [entryType, setEntryType] = useState<NewEntryType>('receivable');
  const [entryForm, setEntryForm] = useState({
    student: '',
    staff: '',
    vendor: '',
    feeSelections: [] as string[],
    discount: '',
    notes: '',
    reference: '',
    salary: {
      base: '55000',
      allowances: '5000',
      deductions: '3500',
    },
    expense: {
      category: 'Utilities',
      amount: '12000',
    },
  });

  const [transactions, setTransactions] = useState<TransactionRow[]>(initialTransactions);
  const [transactionTypeFilter, setTransactionTypeFilter] = useState<'All' | TransactionRow['type']>('All');
  const [transactionCategoryFilter, setTransactionCategoryFilter] = useState<'All' | TransactionRow['category']>('All');
  const [transactionStatusFilter, setTransactionStatusFilter] = useState<'All' | TransactionRow['status']>('All');
  const [transactionQuery, setTransactionQuery] = useState('');
  const [transactionRange, setTransactionRange] = useState({ start: '', end: '' });

  const [reportsRange, setReportsRange] = useState('2024-2025');

  const role = user?.role;
  const isAccountant = role === 'Accountant';
  const canViewReportsOnly = role === 'Principal' || role === 'ManagementHead';

  useEffect(() => {
    if (!isAccountant && !canViewReportsOnly) {
      navigate('/unauthorized', { replace: true });
    }
  }, [isAccountant, canViewReportsOnly, navigate]);

  const availableTabs = useMemo(() => {
    if (isAccountant) {
      return [
        { id: 'collection' as const, label: 'Fee Collection' },
        { id: 'structure' as const, label: 'Configure Structure' },
        { id: 'entry' as const, label: 'New Entry' },
        { id: 'transactions' as const, label: 'View Transactions' },
        { id: 'reports' as const, label: 'Reports' },
      ];
    }
    if (canViewReportsOnly) {
      return [{ id: 'reports' as const, label: 'Reports' }];
    }
    return [];
  }, [canViewReportsOnly, isAccountant]);

  const [activeTab, setActiveTab] = useState<ActiveTab>(availableTabs[0]?.id ?? 'collection');

  useEffect(() => {
    if (!availableTabs.some((tab) => tab.id === activeTab) && availableTabs.length > 0) {
      setActiveTab(availableTabs[0].id);
    }
  }, [activeTab, availableTabs]);

  const statusOfRow = (row: FeeCollectionRow): FeeCollectionStatus => {
    if (row.amountPaid >= row.amount) {
      return 'Paid';
    }
    const today = new Date();
    const due = new Date(row.dueDate);
    return due < today ? 'Overdue' : 'Pending';
  };

  const filteredCollectionRows = useMemo(() => {
    return collectionRows.filter((row) => {
      const matchesSearch =
        !collectionSearch ||
        row.studentName.toLowerCase().includes(collectionSearch.toLowerCase()) ||
        row.admissionNo.toLowerCase().includes(collectionSearch.toLowerCase()) ||
        row.parentPhone.replace(/\s+/g, '').includes(collectionSearch.replace(/\s+/g, ''));
      const matchesYear = collectionYear === 'All' || row.academicYear === collectionYear;
      const matchesClass = collectionClass === 'All' || row.className === collectionClass;
      const matchesStatus = collectionStatus === 'All' || statusOfRow(row) === collectionStatus;
      const matchesStart = !dateStart || new Date(row.dueDate) >= new Date(dateStart);
      const matchesEnd = !dateEnd || new Date(row.dueDate) <= new Date(dateEnd);
      return matchesSearch && matchesYear && matchesClass && matchesStatus && matchesStart && matchesEnd;
    });
  }, [collectionRows, collectionSearch, collectionYear, collectionClass, collectionStatus, dateStart, dateEnd]);

  const collectionTotals = useMemo(() => {
    const totalFees = filteredCollectionRows.reduce((sum, row) => sum + row.amount, 0);
    const collected = filteredCollectionRows.reduce((sum, row) => sum + Math.min(row.amountPaid, row.amount), 0);
    const outstanding = totalFees - collected;
    const overdue = filteredCollectionRows
      .filter((row) => statusOfRow(row) === 'Overdue')
      .reduce((sum, row) => sum + Math.max(row.amount - row.amountPaid, 0), 0);
    const paidCount = filteredCollectionRows.filter((row) => statusOfRow(row) === 'Paid').length;
    return {
      totalFees,
      collected,
      outstanding,
      overdue,
      paidCount,
    };
  }, [filteredCollectionRows]);

  const collectionPieStyle = useMemo(() => {
    const { totalFees, collected, outstanding, overdue } = collectionTotals;
    if (totalFees <= 0) {
      return 'conic-gradient(#e2e8f0 0deg 360deg)';
    }
    const collectedAngle = Math.min(360, (collected / totalFees) * 360);
    const overdueAngle = Math.min(360 - collectedAngle, (overdue / totalFees) * 360);
    const pendingAngle = Math.max(0, 360 - collectedAngle - overdueAngle);
    return `conic-gradient(#28A745 0deg ${collectedAngle}deg, #FFC107 ${collectedAngle}deg ${
      collectedAngle + pendingAngle
    }deg, #DC3545 ${collectedAngle + pendingAngle}deg 360deg)`;
  }, [collectionTotals]);

  const classes = useMemo(() => {
    const values = new Set(filteredCollectionRows.map((row) => row.className));
    return ['All', ...Array.from(values)];
  }, [filteredCollectionRows]);

  const toggleCollectionSelection = (id: string) => {
    setSelectedCollection((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAllCollection = () => {
    if (selectedCollection.size === filteredCollectionRows.length) {
      setSelectedCollection(new Set());
      return;
    }
    setSelectedCollection(new Set(filteredCollectionRows.map((row) => row.id)));
  };

  const updateCollectionRow = (id: string, updater: (row: FeeCollectionRow) => FeeCollectionRow) => {
    setCollectionRows((rows) => rows.map((row) => (row.id === id ? updater(row) : row)));
  };

  const handleCollectionAmountChange = (id: string, field: 'amount' | 'amountPaid', value: string) => {
    const numeric = Math.max(0, Number(value.replace(/[^0-9.]/g, '')) || 0);
    updateCollectionRow(id, (row) => {
      const next = { ...row, [field]: numeric } as FeeCollectionRow;
      if (field === 'amount' && next.amountPaid > numeric) {
        next.amountPaid = numeric;
      }
      return next;
    });
  };

  const handleCollectionStatusToggle = (id: string, paid: boolean) => {
    updateCollectionRow(id, (row) => ({ ...row, amountPaid: paid ? row.amount : 0 }));
  };

  const handleCollectionDueDateChange = (id: string, value: string) => {
    updateCollectionRow(id, (row) => ({ ...row, dueDate: value }));
  };

  const handleCollectionCategoryChange = (id: string, value: string) => {
    updateCollectionRow(id, (row) => ({ ...row, feeCategory: value }));
  };

  const handleSendReminder = (ids: string[]) => {
    if (ids.length === 0) {
      setToast({ message: 'Select at least one record to send reminders.', type: 'warning' });
      return;
    }
    setToast({
      message: `Reminder triggered for ${ids.length} account${ids.length > 1 ? 's' : ''}.`,
      type: 'success',
    });
  };

  const handleExportCollection = (format: 'csv' | 'pdf') => {
    setToast({ message: `Exporting fee collection data as ${format.toUpperCase()}...`, type: 'info' });
  };

  const addFeeRow = () => {
    const next: FeeStructureRow = {
      id: `FS-${Date.now()}`,
      category: 'New Fee Category',
      amount: 0,
      dueDate: new Date().toISOString().split('T')[0],
      applicableTo: ['All'],
      type: 'academic',
    };
    setFeeStructure((prev) => [...prev, next]);
    setExpandedFees((prev) => new Set(prev).add(next.id));
  };

  const addSubFee = (parentId: string) => {
    setFeeStructure((prev) =>
      prev.map((row) => {
        if (row.id !== parentId) return row;
        const nextSub: FeeStructureRow = {
          id: `${parentId}-${Date.now()}`,
          category: 'New Sub Fee',
          amount: 0,
          dueDate: new Date().toISOString().split('T')[0],
          applicableTo: [...row.applicableTo],
          type: row.type,
        };
        const subFees = row.subFees ? [...row.subFees, nextSub] : [nextSub];
        return { ...row, subFees };
      })
    );
    setExpandedFees((prev) => {
      const next = new Set(prev);
      next.add(parentId);
      return next;
    });
  };

  const updateFeeRow = (
    id: string,
    updater: (row: FeeStructureRow) => FeeStructureRow,
    parentId?: string
  ) => {
    setFeeStructure((prev) =>
      prev.map((row) => {
        if (parentId && row.id === parentId && row.subFees) {
          return {
            ...row,
            subFees: row.subFees.map((sub) => (sub.id === id ? updater(sub) : sub)),
          };
        }
        if (row.id === id) {
          return updater(row);
        }
        return row;
      })
    );
  };

  const removeFeeRow = (id: string, parentId?: string) => {
    if (parentId) {
      setFeeStructure((prev) =>
        prev.map((row) => {
          if (row.id !== parentId || !row.subFees) return row;
          return { ...row, subFees: row.subFees.filter((sub) => sub.id !== id) };
        })
      );
      return;
    }
    setFeeStructure((prev) => prev.filter((row) => row.id !== id));
    setExpandedFees((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const moveFeeRow = (id: string, direction: 'up' | 'down', parentId?: string) => {
    const move = (list: FeeStructureRow[]) => {
      const index = list.findIndex((row) => row.id === id);
      if (index === -1) return list;
      const next = [...list];
      const swapIndex = direction === 'up' ? index - 1 : index + 1;
      if (swapIndex < 0 || swapIndex >= list.length) return list;
      const temp = next[index];
      next[index] = next[swapIndex];
      next[swapIndex] = temp;
      return next;
    };

    if (parentId) {
      setFeeStructure((prev) =>
        prev.map((row) => {
          if (row.id !== parentId || !row.subFees) return row;
          return { ...row, subFees: move(row.subFees) };
        })
      );
      return;
    }

    setFeeStructure((prev) => move(prev));
  };

  const toggleFeeExpansion = (id: string) => {
    setExpandedFees((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSaveFeeStructure = async () => {
    setSavingStructure(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSavingStructure(false);
    setToast({ message: 'Fee structure saved with audit trail recorded.', type: 'success' });
  };

  const handleImportFeeStructure = () => {
    setToast({ message: 'CSV import validation coming soon.', type: 'info' });
  };

  const feeStructureTotals = useMemo(() => {
    const flatten = (rows: FeeStructureRow[]): FeeStructureRow[] => {
      return rows.flatMap((row) => [row, ...(row.subFees ? flatten(row.subFees) : [])]);
    };
    const allRows = flatten(feeStructure);
    const total = allRows.reduce((sum, row) => sum + row.amount, 0);
    const overdueTotal = allRows
      .filter((row) => new Date(row.dueDate) < new Date())
      .reduce((sum, row) => sum + row.amount, 0);
    return { total, overdueTotal };
  }, [feeStructure]);

  const feeStructurePieStyle = useMemo(() => {
    const { total, overdueTotal } = feeStructureTotals;
    if (total <= 0) return 'conic-gradient(#e2e8f0 0deg 360deg)';
    const overdueAngle = Math.min(360, (overdueTotal / total) * 360);
    return `conic-gradient(#007BFF 0deg ${360 - overdueAngle}deg, #DC3545 ${360 - overdueAngle}deg 360deg)`;
  }, [feeStructureTotals]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((row) => {
      const matchesType = transactionTypeFilter === 'All' || row.type === transactionTypeFilter;
      const matchesCategory = transactionCategoryFilter === 'All' || row.category === transactionCategoryFilter;
      const matchesStatus = transactionStatusFilter === 'All' || row.status === transactionStatusFilter;
      const matchesQuery =
        !transactionQuery ||
        row.recipient.toLowerCase().includes(transactionQuery.toLowerCase()) ||
        row.id.toLowerCase().includes(transactionQuery.toLowerCase()) ||
        row.category.toLowerCase().includes(transactionQuery.toLowerCase());
      const matchesStart = !transactionRange.start || new Date(row.date) >= new Date(transactionRange.start);
      const matchesEnd = !transactionRange.end || new Date(row.date) <= new Date(transactionRange.end);
      return matchesType && matchesCategory && matchesStatus && matchesQuery && matchesStart && matchesEnd;
    });
  }, [transactionCategoryFilter, transactionQuery, transactionRange.end, transactionRange.start, transactionStatusFilter, transactionTypeFilter, transactions]);

  const transactionTotals = useMemo(() => {
    const receivable = filteredTransactions
      .filter((row) => row.type === 'Receivable')
      .reduce((sum, row) => sum + row.amount, 0);
    const payable = filteredTransactions
      .filter((row) => row.type === 'Payable')
      .reduce((sum, row) => sum + row.amount, 0);
    const paid = filteredTransactions
      .filter((row) => row.status === 'Paid')
      .reduce((sum, row) => sum + row.amount, 0);
    return { receivable, payable, paid };
  }, [filteredTransactions]);

  const reportsSummary = useMemo(() => {
    const inflow = collectionTotals.collected;
    const outflow = transactionTotals.payable;
    const net = inflow - outflow;
    return { inflow, outflow, net };
  }, [collectionTotals.collected, transactionTotals.payable]);

  const handleEntrySubmit = () => {
    const typeLabel =
      entryType === 'receivable' ? 'Invoice generated' : entryType === 'salary' ? 'Payroll entry logged' : 'Expense recorded';
    setToast({ message: `${typeLabel} successfully.`, type: 'success' });
    setEntryForm((prev) => ({ ...prev, notes: '', discount: '', feeSelections: [] }));
  };

  const renderCollectionTab = () => (
    <div className="space-y-6">
      <Card className="space-y-6 bg-white shadow-lg shadow-blue-100/30">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 rounded-lg border border-blue-200 px-3 py-2 text-sm font-medium text-blue-700 transition hover:border-[#007BFF] hover:text-[#007BFF]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500" />
              <input
                value={collectionSearch}
                onChange={(event) => setCollectionSearch(event.target.value)}
                placeholder="Search admission no., student or parent contact"
                className="w-72 rounded-lg border border-blue-200 bg-blue-50/40 py-2 pl-10 pr-3 text-sm text-gray-700 placeholder:text-blue-500/70 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
              />
            </div>
            <div className="flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
              <Check className="h-3.5 w-3.5" />
              {selectedCollection.size} selected
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => handleSendReminder(Array.from(selectedCollection))}
              className="flex items-center gap-2 rounded-lg bg-[#007BFF] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0066d1]"
            >
              <Send className="h-4 w-4" />
              Send Reminder
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleExportCollection('csv')}
                className="flex items-center gap-2 rounded-lg border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:border-[#007BFF] hover:text-[#007BFF]"
              >
                <Upload className="h-4 w-4" /> CSV
              </button>
              <button
                onClick={() => handleExportCollection('pdf')}
                className="flex items-center gap-2 rounded-lg border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:border-[#007BFF] hover:text-[#007BFF]"
              >
                <FileDown className="h-4 w-4" /> PDF
              </button>
            </div>
          </div>
        </div>
        <div className="grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-4">
  <label className="min-w-0 flex flex-col gap-2 text-sm text-gray-700">
    Academic Year
    <select
      value={collectionYear}
      onChange={(e) => setCollectionYear(e.target.value)}
      className="w-full min-w-0 rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
    >
      <option value="2024-2025">2024-2025</option>
      <option value="2023-2024">2023-2024</option>
      <option value="All">All Academic Years</option>
    </select>
  </label>

  <label className="min-w-0 flex flex-col gap-2 text-sm text-gray-700">
    Class / Section
    <select
      value={collectionClass}
      onChange={(e) => setCollectionClass(e.target.value)}
      className="w-full min-w-0 rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
    >
      {classes.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  </label>

  <label className="min-w-0 flex flex-col gap-2 text-sm text-gray-700">
    Status
    <div className="flex min-w-0 flex-wrap gap-2">
      {(['All', 'Paid', 'Pending', 'Overdue'] as const).map((status) => (
        <button
          key={status}
          onClick={() => setCollectionStatus(status)}
          className={`min-w-[7rem] flex-1 basis-[calc(50%-0.25rem)] rounded-lg border px-3 py-2 text-sm font-medium transition-colors sm:basis-0
            ${
              collectionStatus === status
                ? 'border-[#007BFF] bg-[#007BFF] text-white'
                : 'border-blue-200 bg-white text-gray-600 hover:border-[#007BFF]/70'
            }`}
        >
          {status}
        </button>
      ))}
    </div>
  </label>

  <div className="min-w-0 flex flex-col gap-2 text-sm text-gray-700">
    Due Date Range
    <div className="flex min-w-0 flex-col gap-2 sm:flex-row">
      <div className="relative flex-1 min-w-0">
        <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500" />
        <input
          type="date"
          value={dateStart}
          onChange={(e) => setDateStart(e.target.value)}
          className="w-full min-w-0 rounded-lg border border-blue-200 px-3 py-2 pl-9 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
        />
      </div>
      <div className="relative flex-1 min-w-0">
        <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500" />
        <input
          type="date"
          value={dateEnd}
          onChange={(e) => setDateEnd(e.target.value)}
          className="w-full min-w-0 rounded-lg border border-blue-200 px-3 py-2 pl-9 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
        />
      </div>
    </div>
  </div>
</div>

      </Card>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-blue-100">
              <thead className="bg-blue-50 text-left text-xs font-semibold uppercase tracking-wide text-blue-700">
                <tr>
                  <th className="px-4 py-3">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-blue-300 text-[#007BFF] focus:ring-[#007BFF]"
                      onChange={toggleAllCollection}
                      checked={
                        filteredCollectionRows.length > 0 &&
                        selectedCollection.size === filteredCollectionRows.length
                      }
                    />
                  </th>
                  <th className="px-4 py-3">Admission No.</th>
                  <th className="px-4 py-3">Student Name</th>
                  <th className="px-4 py-3">Class</th>
                  <th className="px-4 py-3">Fee Category</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                  <th className="px-4 py-3 text-right">Amount Paid</th>
                  <th className="px-4 py-3 text-right">Balance</th>
                  <th className="px-4 py-3">Due Date</th>
                  <th className="px-4 py-3">Paid</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-50 text-sm">
                {filteredCollectionRows.map((row) => {
                  const status = statusOfRow(row);
                  const balance = Math.max(row.amount - row.amountPaid, 0);
                  return (
                    <tr
                      key={row.id}
                      className={`transition hover:bg-blue-50/70 ${
                        status === 'Paid'
                          ? 'bg-[#28A745]/5'
                          : status === 'Overdue'
                          ? 'bg-[#DC3545]/5'
                          : 'bg-white'
                      }`}
                    >
                      <td className="px-4 py-4">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-blue-300 text-[#007BFF] focus:ring-[#007BFF]"
                          checked={selectedCollection.has(row.id)}
                          onChange={() => toggleCollectionSelection(row.id)}
                        />
                      </td>
                      <td className="px-4 py-4">
                        <button className="text-sm font-semibold text-[#007BFF] hover:underline">
                          {row.admissionNo}
                        </button>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white ${row.avatarColor}`}
                          >
                            {row.studentName
                              .split(' ')
                              .map((part) => part.charAt(0))
                              .slice(0, 2)
                              .join('')}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">{row.studentName}</p>
                            <p className="text-xs text-blue-600">Parent: {row.parentPhone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-gray-700">{row.className}</td>
                      <td className="px-4 py-4">
                        <select
                          value={row.feeCategory}
                          onChange={(event) => handleCollectionCategoryChange(row.id, event.target.value)}
                          className="rounded-lg border border-transparent bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                        >
                          {feeCategories.map((category) => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-4">
                        <input
                          type="number"
                          value={row.amount}
                          min={0}
                          onChange={(event) => handleCollectionAmountChange(row.id, 'amount', event.target.value)}
                          className="w-28 rounded-lg border border-transparent bg-blue-50 px-2 py-1 text-right font-semibold text-blue-700 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <input
                          type="number"
                          value={row.amountPaid}
                          min={0}
                          max={row.amount}
                          onChange={(event) => handleCollectionAmountChange(row.id, 'amountPaid', event.target.value)}
                          className="w-28 rounded-lg border border-transparent bg-green-50 px-2 py-1 text-right font-semibold text-[#28A745] focus:border-[#28A745] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#28A745]"
                        />
                      </td>
                      <td className="px-4 py-4 text-right font-semibold text-[#DC3545]">
                        ₹{balance.toLocaleString()}
                      </td>
                      <td className="px-4 py-4">
                        <input
                          type="date"
                          value={row.dueDate}
                          onChange={(event) => handleCollectionDueDateChange(row.id, event.target.value)}
                          className="rounded-lg border border-transparent bg-blue-50 px-3 py-1 text-sm text-gray-700 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => handleCollectionStatusToggle(row.id, status !== 'Paid')}
                          className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold transition ${
                            status === 'Paid'
                              ? 'bg-[#28A745]/15 text-[#28A745]'
                              : 'bg-[#DC3545]/10 text-[#DC3545] hover:bg-[#DC3545]/20'
                          }`}
                        >
                          <span>{status === 'Paid' ? 'Yes' : 'No'}</span>
                          {status === 'Paid' ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                        </button>
                      </td>
                      <td className="px-4 py-4">
                        {status === 'Paid' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#28A745]/15 px-3 py-1 text-xs font-semibold text-[#28A745]">
                            Paid
                          </span>
                        )}
                        {status === 'Pending' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-600">
                            Pending
                          </span>
                        )}
                        {status === 'Overdue' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#DC3545]/15 px-3 py-1 text-xs font-semibold text-[#DC3545]">
                            Overdue
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button
                          onClick={() => handleSendReminder([row.id])}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#007BFF] px-3 py-1.5 text-xs font-semibold text-[#007BFF] transition hover:bg-[#007BFF]/10"
                        >
                          <Bell className="h-3.5 w-3.5" />
                          Reminder
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
        <Card className="space-y-6 bg-gradient-to-br from-blue-50 via-white to-blue-100/40">
          <div className="flex items-center justify-between border-b border-blue-100 px-5 py-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-500">Summary</p>
              <h3 className="text-lg font-bold text-gray-800">Total Overview</h3>
            </div>
            <PieChart className="h-5 w-5 text-[#007BFF]" />
          </div>
          <div className="flex flex-col items-center gap-6 px-5 pb-6">
            <div
              className="relative flex h-40 w-40 items-center justify-center rounded-full"
              style={{ backgroundImage: collectionPieStyle }}
            >
              <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white text-center">
                <p className="text-xs font-semibold text-blue-500">Collected</p>
                <p className="text-lg font-bold text-[#28A745]">₹{collectionTotals.collected.toLocaleString()}</p>
              </div>
            </div>
            <div className="w-full space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-lg bg-blue-50 px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-blue-500">Total Fees</p>
                  <p className="text-lg font-bold text-[#007BFF]">₹{collectionTotals.totalFees.toLocaleString()}</p>
                </div>
                <DollarSign className="h-5 w-5 text-[#007BFF]" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#28A745]/10 px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-[#28A745]">Outstanding</p>
                  <p className="text-lg font-bold text-[#28A745]">₹{collectionTotals.outstanding.toLocaleString()}</p>
                </div>
                <ArrowDownRight className="h-5 w-5 text-[#28A745]" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#DC3545]/10 px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-[#DC3545]">Overdue</p>
                  <p className="text-lg font-bold text-[#DC3545]">₹{collectionTotals.overdue.toLocaleString()}</p>
                </div>
                <AlertCircle className="h-5 w-5 text-[#DC3545]" />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderStructureTab = () => (
    <div className="space-y-6">
      <Card className="flex flex-col gap-4 bg-white shadow-lg shadow-blue-100/30 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-500">Structure</p>
          <h3 className="text-xl font-bold text-gray-800">Configure Fee Structure</h3>
          <p className="text-sm text-gray-600">
            Inline edit, reorder, and import CSV to manage academic and non-academic fee components.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={addFeeRow}
            className="flex items-center gap-2 rounded-lg bg-[#007BFF] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0066d1]"
          >
            <Plus className="h-4 w-4" /> Add Row
          </button>
          <button
            onClick={handleImportFeeStructure}
            className="flex items-center gap-2 rounded-lg border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:border-[#007BFF] hover:text-[#007BFF]"
          >
            <Upload className="h-4 w-4" /> Import CSV
          </button>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-blue-100">
              <thead className="bg-blue-50 text-left text-xs font-semibold uppercase tracking-wide text-blue-700">
                <tr>
                  <th className="px-4 py-3">Fee Category</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                  <th className="px-4 py-3">Due Date</th>
                  <th className="px-4 py-3">Applicable To</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-50 text-sm">
                {feeStructure.map((row, index) => (
                  <>
                    <tr key={row.id} className="bg-white transition hover:bg-blue-50/60">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => toggleFeeExpansion(row.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-blue-200 text-blue-600 transition hover:border-[#007BFF] hover:text-[#007BFF]"
                          >
                            {expandedFees.has(row.id) ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                          </button>
                          <input
                            value={row.category}
                            onChange={(event) =>
                              updateFeeRow(row.id, (current) => ({ ...current, category: event.target.value }))
                            }
                            className="w-full rounded-lg border border-transparent bg-blue-50 px-3 py-1 font-semibold text-blue-700 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                          />
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <input
                          type="number"
                          min={0}
                          value={row.amount}
                          onChange={(event) =>
                            updateFeeRow(row.id, (current) => ({ ...current, amount: Number(event.target.value) || 0 }))
                          }
                          className="w-32 rounded-lg border border-transparent bg-blue-50 px-3 py-1 text-right font-semibold text-blue-700 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <input
                          type="date"
                          value={row.dueDate}
                          onChange={(event) =>
                            updateFeeRow(row.id, (current) => ({ ...current, dueDate: event.target.value }))
                          }
                          className="rounded-lg border border-transparent bg-blue-50 px-3 py-1 text-sm text-gray-700 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                        />
                      </td>
                      <td className="px-4 py-4">
                        <input
                          value={row.applicableTo.join(', ')}
                          onChange={(event) =>
                            updateFeeRow(row.id, (current) => ({
                              ...current,
                              applicableTo: event.target.value
                                .split(',')
                                .map((item) => item.trim())
                                .filter(Boolean),
                            }))
                          }
                          className="w-full rounded-lg border border-transparent bg-blue-50 px-3 py-1 text-sm text-gray-700 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                        />
                      </td>
                      <td className="px-4 py-4 text-gray-600">
                        <select
                          value={row.type}
                          onChange={(event) =>
                            updateFeeRow(row.id, (current) => ({
                              ...current,
                              type: event.target.value as FeeStructureRow['type'],
                              subFees: current.subFees?.map((sub) => ({
                                ...sub,
                                type: event.target.value as FeeStructureRow['type'],
                              })),
                            }))
                          }
                          className="rounded-lg border border-transparent bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                        >
                          <option value="academic">Academic</option>
                          <option value="non-academic">Non Academic</option>
                        </select>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => moveFeeRow(row.id, 'up')}
                            className="rounded-lg border border-blue-200 px-2 py-1 text-xs font-semibold text-blue-600 transition hover:border-[#007BFF] hover:text-[#007BFF]"
                            disabled={index === 0}
                          >
                            ↑
                          </button>
                          <button
                            onClick={() => moveFeeRow(row.id, 'down')}
                            className="rounded-lg border border-blue-200 px-2 py-1 text-xs font-semibold text-blue-600 transition hover:border-[#007BFF] hover:text-[#007BFF]"
                            disabled={index === feeStructure.length - 1}
                          >
                            ↓
                          </button>
                          <button
                            onClick={() => addSubFee(row.id)}
                            className="rounded-lg border border-blue-200 px-3 py-1 text-xs font-semibold text-blue-600 transition hover:border-[#007BFF] hover:text-[#007BFF]"
                          >
                            Add Sub-Fee
                          </button>
                          <button
                            onClick={() => removeFeeRow(row.id)}
                            className="rounded-lg border border-[#DC3545] px-3 py-1 text-xs font-semibold text-[#DC3545] transition hover:bg-[#DC3545]/10"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                    {expandedFees.has(row.id) && row.subFees && row.subFees.length > 0 && (
                      <tr key={`${row.id}-sub`} className="bg-blue-50/40">
                        <td colSpan={6} className="px-8 py-4">
                          <div className="space-y-3">
                            {row.subFees.map((sub, subIndex) => (
                              <div key={sub.id} className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
                                <div className="grid gap-4 md:grid-cols-5">
                                  <input
                                    value={sub.category}
                                    onChange={(event) =>
                                      updateFeeRow(
                                        sub.id,
                                        (current) => ({ ...current, category: event.target.value }),
                                        row.id
                                      )
                                    }
                                    className="rounded-lg border border-transparent bg-blue-50 px-3 py-1 font-semibold text-blue-700 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                                  />
                                  <input
                                    type="number"
                                    min={0}
                                    value={sub.amount}
                                    onChange={(event) =>
                                      updateFeeRow(
                                        sub.id,
                                        (current) => ({ ...current, amount: Number(event.target.value) || 0 }),
                                        row.id
                                      )
                                    }
                                    className="rounded-lg border border-transparent bg-blue-50 px-3 py-1 text-right font-semibold text-blue-700 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                                  />
                                  <input
                                    type="date"
                                    value={sub.dueDate}
                                    onChange={(event) =>
                                      updateFeeRow(
                                        sub.id,
                                        (current) => ({ ...current, dueDate: event.target.value }),
                                        row.id
                                      )
                                    }
                                    className="rounded-lg border border-transparent bg-blue-50 px-3 py-1 text-sm text-gray-700 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                                  />
                                  <input
                                    value={sub.applicableTo.join(', ')}
                                    onChange={(event) =>
                                      updateFeeRow(
                                        sub.id,
                                        (current) => ({
                                          ...current,
                                          applicableTo: event.target.value
                                            .split(',')
                                            .map((item) => item.trim())
                                            .filter(Boolean),
                                        }),
                                        row.id
                                      )
                                    }
                                    className="rounded-lg border border-transparent bg-blue-50 px-3 py-1 text-sm text-gray-700 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                                  />
                                  <div className="flex items-center justify-end gap-2">
                                    <button
                                      onClick={() => moveFeeRow(sub.id, 'up', row.id)}
                                      className="rounded-lg border border-blue-200 px-2 py-1 text-xs font-semibold text-blue-600 transition hover:border-[#007BFF] hover:text-[#007BFF]"
                                      disabled={subIndex === 0}
                                    >
                                      ↑
                                    </button>
                                    <button
                                      onClick={() => moveFeeRow(sub.id, 'down', row.id)}
                                      className="rounded-lg border border-blue-200 px-2 py-1 text-xs font-semibold text-blue-600 transition hover:border-[#007BFF] hover:text-[#007BFF]"
                                      disabled={!row.subFees || subIndex === row.subFees.length - 1}
                                    >
                                      ↓
                                    </button>
                                    <button
                                      onClick={() => removeFeeRow(sub.id, row.id)}
                                      className="rounded-lg border border-[#DC3545] px-3 py-1 text-xs font-semibold text-[#DC3545] transition hover:bg-[#DC3545]/10"
                                    >
                                      Delete
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card className="space-y-6 bg-gradient-to-br from-blue-50 via-white to-blue-100/40">
          <div className="flex items-center justify-between border-b border-blue-100 px-5 py-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-500">Total Calculator</p>
              <h3 className="text-lg font-bold text-gray-800">Fee Distribution</h3>
            </div>
            <Filter className="h-5 w-5 text-[#007BFF]" />
          </div>
          <div className="flex flex-col items-center gap-6 px-5 pb-6">
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full" style={{ backgroundImage: feeStructurePieStyle }}>
              <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-white text-center">
                <p className="text-xs font-semibold text-blue-500">Total</p>
                <p className="text-lg font-bold text-[#007BFF]">₹{feeStructureTotals.total.toLocaleString()}</p>
              </div>
            </div>
            <div className="w-full space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-lg bg-blue-50 px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-blue-500">Current Total</p>
                  <p className="text-lg font-bold text-[#007BFF]">₹{feeStructureTotals.total.toLocaleString()}</p>
                </div>
                <ClipboardList className="h-5 w-5 text-[#007BFF]" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#DC3545]/10 px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-[#DC3545]">Overdue Configuration</p>
                  <p className="text-lg font-bold text-[#DC3545]">₹{feeStructureTotals.overdueTotal.toLocaleString()}</p>
                </div>
                <AlertCircle className="h-5 w-5 text-[#DC3545]" />
              </div>
              <div className="rounded-lg border border-dashed border-blue-200 bg-white px-4 py-3 text-sm text-blue-600">
                Drag rows to reorder and maintain consistent fee sequencing. Changes auto-update the totals.
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="sticky bottom-0 flex items-center justify-between rounded-xl border border-blue-100 bg-white/90 p-4 shadow-lg shadow-blue-100/50 backdrop-blur">
        <div className="text-sm text-gray-600">
          Last updated {new Date().toLocaleDateString()} • Draft changes ready for audit log preview.
        </div>
        <button
          onClick={handleSaveFeeStructure}
          disabled={savingStructure}
          className="flex items-center gap-2 rounded-lg bg-[#007BFF] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0066d1] disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          <Save className="h-4 w-4" />
          {savingStructure ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );

  const flattenedFees = useMemo(() => {
    const flatten = (rows: FeeStructureRow[]): FeeStructureRow[] =>
      rows.flatMap((row) => [row, ...(row.subFees ? flatten(row.subFees) : [])]);
    return flatten(feeStructure);
  }, [feeStructure]);

  const entryFeeSummary = useMemo(() => {
    const catalog = new Map(flattenedFees.map((row) => [row.category, row.amount]));
    const selectedTotal = entryForm.feeSelections.reduce(
      (sum, category) => sum + (catalog.get(category) ?? 0),
      0
    );
    const discountPercent = Math.min(100, Math.max(0, Number(entryForm.discount) || 0));
    const discountAmount = Math.round((selectedTotal * discountPercent) / 100);
    return {
      selectedTotal,
      discountPercent,
      discountAmount,
      net: Math.max(0, selectedTotal - discountAmount),
    };
  }, [entryForm.discount, entryForm.feeSelections, flattenedFees]);

  const toggleFeeSelection = (category: string) => {
    setEntryForm((prev) => {
      const selections = new Set(prev.feeSelections);
      if (selections.has(category)) {
        selections.delete(category);
      } else {
        selections.add(category);
      }
      return { ...prev, feeSelections: Array.from(selections) };
    });
  };

  const salarySummary = useMemo(() => {
    const base = Math.max(0, Number(entryForm.salary.base) || 0);
    const allowances = Math.max(0, Number(entryForm.salary.allowances) || 0);
    const deductions = Math.max(0, Number(entryForm.salary.deductions) || 0);
    const total = base + allowances - deductions;
    return { base, allowances, deductions, total: Math.max(0, total) };
  }, [entryForm.salary.allowances, entryForm.salary.base, entryForm.salary.deductions]);

  const expenseAmount = useMemo(() => Math.max(0, Number(entryForm.expense.amount) || 0), [entryForm.expense.amount]);

  const renderEntryTab = () => (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <Card className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-500">New Entry</p>
          <h3 className="text-xl font-bold text-gray-800">Record Financial Transaction</h3>
          <p className="text-sm text-gray-600">Select the transaction type to display the relevant form controls.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <label className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition ${
            entryType === 'receivable' ? 'border-[#007BFF] bg-[#007BFF]/10 text-[#007BFF]' : 'border-blue-200 text-gray-600'
          }`}>
            <input
              type="radio"
              name="entry-type"
              value="receivable"
              checked={entryType === 'receivable'}
              onChange={() => setEntryType('receivable')}
            />
            Student Fee (Receivable)
          </label>
          <label className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition ${
            entryType === 'salary' ? 'border-[#007BFF] bg-[#007BFF]/10 text-[#007BFF]' : 'border-blue-200 text-gray-600'
          }`}>
            <input
              type="radio"
              name="entry-type"
              value="salary"
              checked={entryType === 'salary'}
              onChange={() => setEntryType('salary')}
            />
            Staff Salary (Payable)
          </label>
          <label className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition ${
            entryType === 'expense' ? 'border-[#007BFF] bg-[#007BFF]/10 text-[#007BFF]' : 'border-blue-200 text-gray-600'
          }`}>
            <input
              type="radio"
              name="entry-type"
              value="expense"
              checked={entryType === 'expense'}
              onChange={() => setEntryType('expense')}
            />
            Vendor / Expense (Payable)
          </label>
        </div>

        {entryType === 'receivable' && (
          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-semibold text-gray-700">
                Select Student
                <input
                  value={entryForm.student}
                  onChange={(event) => setEntryForm((prev) => ({ ...prev, student: event.target.value }))}
                  placeholder="Search student by name or admission number"
                  className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                />
              </label>
              <label className="text-sm font-semibold text-gray-700">
                Discount (%)
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={entryForm.discount}
                  onChange={(event) => setEntryForm((prev) => ({ ...prev, discount: event.target.value }))}
                  className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                />
              </label>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700">Fee Categories</p>
              <div className="mt-3 grid gap-2 md:grid-cols-2">
                {feeCategories.map((category) => (
                  <label
                    key={category}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${
                      entryForm.feeSelections.includes(category)
                        ? 'border-[#28A745] bg-[#28A745]/10 text-[#28A745]'
                        : 'border-blue-200 text-gray-600'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={entryForm.feeSelections.includes(category)}
                      onChange={() => toggleFeeSelection(category)}
                    />
                    {category}
                  </label>
                ))}
              </div>
            </div>
            <label className="block text-sm font-semibold text-gray-700">
              Notes
              <textarea
                value={entryForm.notes}
                onChange={(event) => setEntryForm((prev) => ({ ...prev, notes: event.target.value }))}
                placeholder="Mention discount reasons or payment remarks"
                className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                rows={3}
              />
            </label>
            <button
              onClick={handleEntrySubmit}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#007BFF] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0066d1]"
            >
              <FileDown className="h-4 w-4" /> Generate Invoice
            </button>
          </div>
        )}

        {entryType === 'salary' && (
          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-semibold text-gray-700">
                Select Staff Member
                <input
                  value={entryForm.staff}
                  onChange={(event) => setEntryForm((prev) => ({ ...prev, staff: event.target.value }))}
                  placeholder="Search staff by name or ID"
                  className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                />
              </label>
              <label className="text-sm font-semibold text-gray-700">
                Reference Month
                <input
                  type="month"
                  value={entryForm.reference}
                  onChange={(event) => setEntryForm((prev) => ({ ...prev, reference: event.target.value }))}
                  className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                />
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <label className="text-sm font-semibold text-gray-700">
                Base Salary
                <input
                  type="number"
                  min={0}
                  value={entryForm.salary.base}
                  onChange={(event) =>
                    setEntryForm((prev) => ({
                      ...prev,
                      salary: { ...prev.salary, base: event.target.value },
                    }))
                  }
                  className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                />
              </label>
              <label className="text-sm font-semibold text-gray-700">
                Allowances
                <input
                  type="number"
                  min={0}
                  value={entryForm.salary.allowances}
                  onChange={(event) =>
                    setEntryForm((prev) => ({
                      ...prev,
                      salary: { ...prev.salary, allowances: event.target.value },
                    }))
                  }
                  className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                />
              </label>
              <label className="text-sm font-semibold text-gray-700">
                Deductions
                <input
                  type="number"
                  min={0}
                  value={entryForm.salary.deductions}
                  onChange={(event) =>
                    setEntryForm((prev) => ({
                      ...prev,
                      salary: { ...prev.salary, deductions: event.target.value },
                    }))
                  }
                  className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                />
              </label>
            </div>
            <label className="block text-sm font-semibold text-gray-700">
              Notes
              <textarea
                value={entryForm.notes}
                onChange={(event) => setEntryForm((prev) => ({ ...prev, notes: event.target.value }))}
                placeholder="Include payroll remarks, PF/TDS details, etc."
                className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                rows={3}
              />
            </label>
            <button
              onClick={handleEntrySubmit}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#007BFF] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0066d1]"
            >
              <Briefcase className="h-4 w-4" /> Log Payroll Entry
            </button>
          </div>
        )}

        {entryType === 'expense' && (
          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-semibold text-gray-700">
                Vendor Name
                <input
                  value={entryForm.vendor}
                  onChange={(event) => setEntryForm((prev) => ({ ...prev, vendor: event.target.value }))}
                  placeholder="Enter vendor or supplier"
                  className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                />
              </label>
              <label className="text-sm font-semibold text-gray-700">
                Reference / Bill #
                <input
                  value={entryForm.reference}
                  onChange={(event) => setEntryForm((prev) => ({ ...prev, reference: event.target.value }))}
                  placeholder="Invoice or bill number"
                  className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                />
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-semibold text-gray-700">
                Category
                <select
                  value={entryForm.expense.category}
                  onChange={(event) =>
                    setEntryForm((prev) => ({
                      ...prev,
                      expense: { ...prev.expense, category: event.target.value },
                    }))
                  }
                  className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                >
                  <option value="Utilities">Utilities</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Stationery">Stationery</option>
                  <option value="Transport">Transport</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-gray-700">
                Amount (₹)
                <input
                  type="number"
                  min={0}
                  value={entryForm.expense.amount}
                  onChange={(event) =>
                    setEntryForm((prev) => ({
                      ...prev,
                      expense: { ...prev.expense, amount: event.target.value },
                    }))
                  }
                  className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                />
              </label>
            </div>
            <label className="block text-sm font-semibold text-gray-700">
              Notes
              <textarea
                value={entryForm.notes}
                onChange={(event) => setEntryForm((prev) => ({ ...prev, notes: event.target.value }))}
                placeholder="Add payment references or due dates"
                className="mt-2 w-full rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                rows={3}
              />
            </label>
            <button
              onClick={handleEntrySubmit}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#007BFF] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0066d1]"
            >
              <Wallet className="h-4 w-4" /> Log Expense
            </button>
          </div>
        )}
      </Card>

      <Card className="space-y-5 bg-gradient-to-br from-blue-50 via-white to-blue-100/40">
        <div className="flex items-center justify-between border-b border-blue-100 px-5 py-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-500">Preview</p>
            <h3 className="text-lg font-bold text-gray-800">Summary Snapshot</h3>
          </div>
          <BarChart3 className="h-5 w-5 text-[#007BFF]" />
        </div>
        <div className="space-y-4 px-5 pb-5 text-sm">
          {entryType === 'receivable' && (
            <div className="space-y-3">
              <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
                <p className="text-xs font-semibold text-blue-500">Selected Student</p>
                <p className="text-base font-bold text-gray-800">{entryForm.student || '—'}</p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
                  <p className="text-xs font-semibold text-blue-500">Selected Fees</p>
                  <p className="text-lg font-bold text-[#007BFF]">
                    ₹{entryFeeSummary.selectedTotal.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
                  <p className="text-xs font-semibold text-[#28A745]">Discount ({entryFeeSummary.discountPercent}%)</p>
                  <p className="text-lg font-bold text-[#28A745]">₹{entryFeeSummary.discountAmount.toLocaleString()}</p>
                </div>
              </div>
              <div className="rounded-lg bg-[#28A745]/10 px-4 py-3">
                <p className="text-xs font-semibold text-[#28A745]">Net Receivable</p>
                <p className="text-xl font-bold text-[#28A745]">₹{entryFeeSummary.net.toLocaleString()}</p>
              </div>
            </div>
          )}

          {entryType === 'salary' && (
            <div className="space-y-3">
              <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
                <p className="text-xs font-semibold text-blue-500">Recipient</p>
                <p className="text-base font-bold text-gray-800">{entryForm.staff || '—'}</p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
                  <p className="text-xs font-semibold text-blue-500">Base + Allowances</p>
                  <p className="text-lg font-bold text-[#007BFF]">
                    ₹{(salarySummary.base + salarySummary.allowances).toLocaleString()}
                  </p>
                </div>
                <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
                  <p className="text-xs font-semibold text-[#DC3545]">Deductions</p>
                  <p className="text-lg font-bold text-[#DC3545]">₹{salarySummary.deductions.toLocaleString()}</p>
                </div>
              </div>
              <div className="rounded-lg bg-[#FFC107]/20 px-4 py-3">
                <p className="text-xs font-semibold text-[#20C997]">Net Payable</p>
                <p className="text-xl font-bold text-[#20C997]">₹{salarySummary.total.toLocaleString()}</p>
              </div>
            </div>
          )}

          {entryType === 'expense' && (
            <div className="space-y-3">
              <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
                <p className="text-xs font-semibold text-blue-500">Vendor</p>
                <p className="text-base font-bold text-gray-800">{entryForm.vendor || '—'}</p>
              </div>
              <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
                <p className="text-xs font-semibold text-blue-500">Category</p>
                <p className="text-base font-bold text-gray-800">{entryForm.expense.category}</p>
              </div>
              <div className="rounded-lg bg-[#DC3545]/10 px-4 py-3">
                <p className="text-xs font-semibold text-[#DC3545]">Amount</p>
                <p className="text-xl font-bold text-[#DC3545]">₹{expenseAmount.toLocaleString()}</p>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );

  const renderTransactionsTab = () => (
    <div className="space-y-6">
      <Card className="space-y-6 bg-white shadow-lg shadow-blue-100/30">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-500">Ledger</p>
            <h3 className="text-xl font-bold text-gray-800">View Transactions</h3>
            <p className="text-sm text-gray-600">Filter receivable and payable entries with quick status insights.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500" />
              <input
                value={transactionQuery}
                onChange={(event) => setTransactionQuery(event.target.value)}
                placeholder="Search by transaction ID, recipient or category"
                className="w-72 rounded-lg border border-blue-200 bg-blue-50/40 py-2 pl-10 pr-3 text-sm text-gray-700 placeholder:text-blue-500/70 focus:border-[#007BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
              />
            </div>
            <button
              onClick={() => {
                setTransactionTypeFilter('All');
                setTransactionCategoryFilter('All');
                setTransactionStatusFilter('All');
                setTransactionQuery('');
                setTransactionRange({ start: '', end: '' });
              }}
              className="flex items-center gap-2 rounded-lg border border-blue-200 px-3 py-2 text-sm font-semibold text-blue-600 transition hover:border-[#007BFF] hover:text-[#007BFF]"
            >
              <RefreshCw className="h-4 w-4" /> Reset Filters
            </button>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <label className="flex flex-col gap-2 text-sm text-gray-700">
            Type
            <div className="flex gap-2">
              {(['All', 'Receivable', 'Payable'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setTransactionTypeFilter(type)}
                  className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                    transactionTypeFilter === type
                      ? 'border-[#007BFF] bg-[#007BFF] text-white'
                      : 'border-blue-200 bg-white text-gray-600 hover:border-[#007BFF]/70'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </label>
          <label className="flex flex-col gap-2 text-sm text-gray-700">
            Category
            <select
              value={transactionCategoryFilter}
              onChange={(event) => setTransactionCategoryFilter(event.target.value as typeof transactionCategoryFilter)}
              className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
            >
              <option value="All">All Categories</option>
              <option value="Fee">Fee</option>
              <option value="Salary">Salary</option>
              <option value="Expense">Expense</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm text-gray-700">
            Status
            <select
              value={transactionStatusFilter}
              onChange={(event) => setTransactionStatusFilter(event.target.value as typeof transactionStatusFilter)}
              className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
              <option value="Due">Due</option>
            </select>
          </label>
          <div className="flex flex-col gap-2 text-sm text-gray-700">
            Date Range
            <div className="flex gap-2">
              <input
                type="date"
                value={transactionRange.start}
                onChange={(event) => setTransactionRange((prev) => ({ ...prev, start: event.target.value }))}
                className="flex-1 rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
              />
              <input
                type="date"
                value={transactionRange.end}
                onChange={(event) => setTransactionRange((prev) => ({ ...prev, end: event.target.value }))}
                className="flex-1 rounded-lg border border-blue-200 px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
              />
            </div>
          </div>
        </div>
      </Card>

      <Card className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-blue-50 px-4 py-3">
            <p className="text-xs font-semibold text-blue-500">Receivables</p>
            <p className="text-lg font-bold text-[#007BFF]">₹{transactionTotals.receivable.toLocaleString()}</p>
          </div>
          <div className="rounded-xl bg-[#FFC107]/20 px-4 py-3">
            <p className="text-xs font-semibold text-[#FFC107]">Payables</p>
            <p className="text-lg font-bold text-[#FFC107]">₹{transactionTotals.payable.toLocaleString()}</p>
          </div>
          <div className="rounded-xl bg-[#20C997]/15 px-4 py-3">
            <p className="text-xs font-semibold text-[#20C997]">Cleared</p>
            <p className="text-lg font-bold text-[#20C997]">₹{transactionTotals.paid.toLocaleString()}</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-blue-100">
            <thead className="bg-blue-50 text-left text-xs font-semibold uppercase tracking-wide text-blue-700">
              <tr>
                <th className="px-4 py-3">Transaction ID</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Recipient</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50 text-sm">
              {filteredTransactions.map((row) => {
                const isReceivable = row.type === 'Receivable';
                const statusColor = (() => {
                  if (row.status === 'Paid') return 'bg-[#20C997]/10 text-[#20C997]';
                  if (row.status === 'Pending' || row.status === 'Due') return 'bg-[#FFC107]/20 text-[#FFC107]';
                  return 'bg-blue-100 text-blue-600';
                })();
                return (
                  <tr key={row.id} className="bg-white transition hover:bg-blue-50/60">
                    <td className="px-4 py-4 font-semibold text-[#007BFF]">{row.id}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          isReceivable ? 'bg-[#007BFF]/10 text-[#007BFF]' : 'bg-[#6f42c1]/10 text-[#6f42c1]'
                        }`}
                      >
                        {row.type}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-gray-700">{row.category}</td>
                    <td className="px-4 py-4 text-gray-700">{row.recipient}</td>
                    <td className="px-4 py-4 text-right font-semibold text-gray-800">₹{row.amount.toLocaleString()}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${statusColor}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-gray-700">{new Date(row.date).toLocaleDateString()}</td>
                    <td className="px-4 py-4 text-gray-600">{row.notes ?? '—'}</td>
                  </tr>
                );
              })}
              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-6 text-center text-sm text-blue-600">
                    No transactions match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );


  const renderReportsTab = () => {
    const totalExpense = expenditureCategories.reduce((sum, item) => sum + item.amount, 0);
    const totalIncome = monthlyFinancials.reduce((sum, item) => sum + item.income, 0);
    const totalOutflow = monthlyFinancials.reduce((sum, item) => sum + item.expense, 0);
    const paidShare = collectionTotals.totalFees > 0 ? collectionTotals.collected / collectionTotals.totalFees : 0;
    const pendingShare = collectionTotals.totalFees > 0 ? collectionTotals.outstanding / collectionTotals.totalFees : 0;

    return (
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Card className="flex flex-col gap-4 bg-white shadow-lg shadow-blue-100/30 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-500">Financial Dashboard</p>
              <h3 className="text-xl font-bold text-gray-800">Reports & Analytics</h3>
              <p className="text-sm text-gray-600">Track receivables, payables, and cash flow trends by academic year.</p>
            </div>
            <select
              value={reportsRange}
              onChange={(event) => setReportsRange(event.target.value)}
              className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm focus:border-[#007BFF] focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
            >
              <option value="2024-2025">2024-2025</option>
              <option value="2023-2024">2023-2024</option>
            </select>
          </Card>

          <Card className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-bold text-gray-800">Collections Report</h4>
                <p className="text-sm text-gray-600">Receivables status across {reportsRange}</p>
              </div>
              <PieChart className="h-5 w-5 text-[#007BFF]" />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="flex flex-col items-center gap-4">
                <div
                  className="relative flex h-36 w-36 items-center justify-center rounded-full"
                  style={{
                    backgroundImage: `conic-gradient(#20C997 0deg ${paidShare * 360}deg, #FFC107 ${paidShare * 360}deg ${
                      (paidShare + pendingShare) * 360
                    }deg, #DC3545 ${(paidShare + pendingShare) * 360}deg 360deg)`,
                  }}
                >
                  <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-white text-center">
                    <p className="text-xs font-semibold text-blue-500">Paid</p>
                    <p className="text-lg font-bold text-[#20C997]">{Math.round(paidShare * 100)}%</p>
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#20C997]" /> Paid
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#FFC107]" /> Pending
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#DC3545]" /> Overdue
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#DC3545]" /> Overdue
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="rounded-lg bg-blue-50 px-4 py-3">
                  <p className="text-xs font-semibold text-blue-500">Total Receivable</p>
                  <p className="text-lg font-bold text-[#007BFF]">₹{collectionTotals.totalFees.toLocaleString()}</p>
                </div>
                <div className="rounded-lg bg-[#20C997]/10 px-4 py-3">
                  <p className="text-xs font-semibold text-[#20C997]">Collected</p>
                  <p className="text-lg font-bold text-[#20C997]">₹{collectionTotals.collected.toLocaleString()}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="rounded-lg bg-blue-50 px-4 py-3">
                  <p className="text-xs font-semibold text-blue-500">Total Receivable</p>
                  <p className="text-lg font-bold text-[#007BFF]">₹{collectionTotals.totalFees.toLocaleString()}</p>
                </div>
                <div className="rounded-lg bg-[#20C997]/10 px-4 py-3">
                  <p className="text-xs font-semibold text-[#20C997]">Collected</p>
                  <p className="text-lg font-bold text-[#20C997]">₹{collectionTotals.collected.toLocaleString()}</p>
                </div>
                <div className="rounded-lg bg-[#FFC107]/20 px-4 py-3">
                  <p className="text-xs font-semibold text-[#FFC107]">Pending</p>
                  <p className="text-lg font-bold text-[#FFC107]">₹{collectionTotals.outstanding.toLocaleString()}</p>
                </div>
                <div className="rounded-lg bg-[#DC3545]/10 px-4 py-3">
                  <p className="text-xs font-semibold text-[#DC3545]">Overdue</p>
                  <p className="text-lg font-bold text-[#DC3545]">₹{collectionTotals.overdue.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-bold text-gray-800">Expenditure Report</h4>
                <p className="text-sm text-gray-600">Payables split by category</p>
              </div>
              <Users className="h-5 w-5 text-[#007BFF]" />
            </div>
            <div className="space-y-4">
              {expenditureCategories.map((item) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-gray-700">
                    <span>{item.label}</span>
                    <span className="font-semibold">₹{item.amount.toLocaleString()}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-blue-100">
                    <div
                      className="h-full rounded-full bg-[#007BFF]"
                      style={{ width: `${Math.round((item.amount / totalExpense) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
              <div className="rounded-lg bg-[#20C997]/10 px-4 py-3">
                <p className="text-xs font-semibold text-[#20C997]">Total Payables Logged</p>
                <p className="text-lg font-bold text-[#20C997]">₹{totalExpense.toLocaleString()}</p>
              </div>
            </div>
          </Card>

          <Card className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-bold text-gray-800">Cash Flow Summary</h4>
                <p className="text-sm text-gray-600">Inflow vs Outflow comparison</p>
              </div>
              <DollarSign className="h-5 w-5 text-[#007BFF]" />
            </div>
            <div className="space-y-3">
              {monthlyFinancials.map((item) => {
                const net = item.income - item.expense;
                const negative = net < 0;
                return (
                  <div key={item.month} className="space-y-2">
                    <div className="flex items-center justify-between text-sm text-gray-700">
                      <span>{item.month}</span>
                      <span className={`font-semibold ${negative ? 'text-[#DC3545]' : 'text-[#20C997]'}`}>
                        {negative ? '▼' : '▲'} ₹{Math.abs(net).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex h-2 w-full gap-2">
                      <div
                        className="h-full rounded-full bg-[#20C997]"
                        style={{ width: `${Math.max(10, Math.round((item.income / (totalIncome || 1)) * 100))}%` }}
                        title={`Income ₹${item.income.toLocaleString()}`}
                      />
                      <div
                        className="h-full rounded-full bg-[#DC3545]"
                        style={{ width: `${Math.max(10, Math.round((item.expense / (totalOutflow || 1)) * 100))}%` }}
                        title={`Expense ₹${item.expense.toLocaleString()}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg bg-blue-50 px-4 py-3">
                <p className="text-xs font-semibold text-blue-500">Total Inflow</p>
                <p className="text-lg font-bold text-[#007BFF]">₹{totalIncome.toLocaleString()}</p>
              </div>
              <div className="rounded-lg bg-[#FFC107]/20 px-4 py-3">
                <p className="text-xs font-semibold text-[#FFC107]">Total Outflow</p>
                <p className="text-lg font-bold text-[#FFC107]">₹{totalOutflow.toLocaleString()}</p>
              </div>
              <div className={`rounded-lg px-4 py-3 ${reportsSummary.net < 0 ? 'bg-[#DC3545]/10' : 'bg-[#20C997]/10'}`}>
                <p className="text-xs font-semibold text-gray-600">Net Cash Flow</p>
                <p className={`text-lg font-bold ${reportsSummary.net < 0 ? 'text-[#DC3545]' : 'text-[#20C997]'}`}>
                  ₹{reportsSummary.net.toLocaleString()}
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="space-y-6 bg-gradient-to-br from-blue-50 via-white to-blue-100/40">
          <div className="flex items-center justify-between border-b border-blue-100 px-5 py-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-500">Highlights</p>
              <h3 className="text-lg font-bold text-gray-800">Performance Overview</h3>
            </div>
            <ArrowUpRight className="h-5 w-5 text-[#007BFF]" />
          </div>
          <div className="space-y-4 px-5 pb-6 text-sm text-gray-700">
            <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
              <p className="text-xs font-semibold text-blue-500">Collections Efficiency</p>
              <p className="text-base font-bold text-[#20C997]">{Math.round(paidShare * 100)}% paid on time</p>
            </div>
            <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
              <p className="text-xs font-semibold text-blue-500">Top Expense</p>
              <p className="text-base font-bold text-[#DC3545]">Staff Salaries · ₹{expenditureCategories[0].amount.toLocaleString()}</p>
            </div>
            <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
              <p className="text-xs font-semibold text-blue-500">Cash Flow</p>
              <p className={`text-base font-bold ${reportsSummary.net < 0 ? 'text-[#DC3545]' : 'text-[#20C997]'}`}>
                {reportsSummary.net < 0 ? 'Negative cash flow flagged' : 'Healthy surplus maintained'}
              </p>
            </div>
          </div>
        </Card>
      </div>
    );
  };

  const renderQuickActions = () => (
    <Card className="space-y-4 bg-gradient-to-br from-blue-50 via-white to-blue-100/40">
      <div className="border-b border-blue-100 px-5 py-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-500">Quick Actions</p>
        <h3 className="text-lg font-bold text-gray-800">Accelerators</h3>
      </div>
      <div className="space-y-3 px-5 pb-5 text-sm text-gray-700">
        <button
          onClick={() => setToast({ message: 'Bulk fee generation queued.', type: 'success' })}
          className="flex w-full items-center justify-between rounded-lg border border-[#007BFF] px-4 py-3 text-left font-semibold text-[#007BFF] transition hover:bg-[#007BFF]/10"
        >
          <span className="flex items-center gap-2">
            <ClipboardList className="h-4 w-4" /> Bulk Generate Student Fees
          </span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
        <button
          onClick={() => setToast({ message: 'Payroll batch processing started.', type: 'success' })}
          className="flex w-full items-center justify-between rounded-lg border border-[#20C997] px-4 py-3 text-left font-semibold text-[#20C997] transition hover:bg-[#20C997]/10"
        >
          <span className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" /> Process Staff Payroll
          </span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
        <p className="rounded-lg bg-white px-4 py-3 text-xs text-blue-600">
          Actions trigger notifications and log entries within the finance workflow for audit readiness.
        </p>
      </div>
    </Card>
  );

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'collection':
        return renderCollectionTab();
      case 'structure':
        return renderStructureTab();
      case 'entry':
        return renderEntryTab();
      case 'transactions':
        return renderTransactionsTab();
      case 'reports':
      default:
        return renderReportsTab();
    }
  };

  if (!isAccountant && !canViewReportsOnly) {
    return null;
  }

  return (
    <div className="space-y-6 pb-12">
      <Breadcrumb
        items={[
          { label: 'Dashboard', to: '/dashboard' },
          { label: 'Financial Management', to: '/fees/config' },
        ]}
      />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-gray-900">Financial Management Suite</h1>
          <p className="text-sm text-gray-600">
            Centralised workspace for fee collection, configuration, invoicing, and analytics. Access restricted to
            authorised finance roles.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-[#28A745]/10 px-4 py-3">
            <p className="text-xs font-semibold text-[#28A745]">Collected This Cycle</p>
            <p className="text-lg font-bold text-[#28A745]">₹{collectionTotals.collected.toLocaleString()}</p>
          </div>
          <div className="rounded-xl bg-[#DC3545]/10 px-4 py-3">
            <p className="text-xs font-semibold text-[#DC3545]">Outstanding</p>
            <p className="text-lg font-bold text-[#DC3545]">₹{collectionTotals.outstanding.toLocaleString()}</p>
          </div>
        </div>

      </div>

      <Card className="overflow-hidden border border-blue-100 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-100 px-4 py-3 text-sm font-semibold text-blue-700">
          {availableTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-4 py-2 transition ${
                activeTab === tab.id
                  ? 'bg-[#007BFF] text-white shadow-sm'
                  : 'text-blue-700 hover:bg-blue-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="p-4 text-xs text-gray-500">
          Keyboard shortcuts: press <span className="font-semibold text-blue-600">/</span> to focus search,{' '}
          <span className="font-semibold text-blue-600">C</span> to open collection actions (Accountant only).
        </div>
      </Card>

      <div className={`grid w-full gap-6 ${isAccountant ? 'xl:grid-cols-[minmax(0,1fr)_300px]' : 'grid-cols-1'}`}>
        <div className="col-span-full min-w-0 space-y-6">
          {renderActiveTabContent()}
        </div>
      </div>


      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
