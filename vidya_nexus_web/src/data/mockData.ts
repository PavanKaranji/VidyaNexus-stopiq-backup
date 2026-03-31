import {
  User,
  Student,
  Staff,
  Fee,
  Activity,
  AcademicYear,
  AssetRecord,
  AssetBorrowLog,
  AssetMaintenanceRecord,
  AssetTransactionRecord,
} from '../types';
import { ALL_ROLES } from '../auth/roles';

export const currentUser: User = {
  id: '1',
  name: 'Dr. Ananya Rao',
  email: 'ananya.rao@school.edu',
  role: 'Principal',
  avatar: 'https://i.pravatar.cc/150?img=1'
};

export const students: Student[] = Array.from({ length: 500 }, (_, i) => ({
  id: `S${String(i + 1).padStart(4, '0')}`,
  name: `Student ${i + 1}`,
  email: `student${i + 1}@school.edu`,
  class: `Grade ${Math.floor(Math.random() * 12) + 1}`,
  enrollmentDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString()
}));

export const staff: Staff[] = Array.from({ length: 150 }, (_, i) => ({
  id: `T${String(i + 1).padStart(4, '0')}`,
  name: `Staff Member ${i + 1}`,
  email: `staff${i + 1}@school.edu`,
  department: ['Mathematics', 'Science', 'English', 'History', 'Physical Education'][Math.floor(Math.random() * 5)],
  role: ALL_ROLES[Math.floor(Math.random() * ALL_ROLES.length)],
  joinDate: new Date(
    2020 + Math.floor(Math.random() * 5),
    Math.floor(Math.random() * 12),
    Math.floor(Math.random() * 28) + 1
  ).toISOString()
}));

export const fees: Fee[] = students.slice(0, 100).map((student, i) => {
  const amount = Math.floor(Math.random() * 5000) + 5000;
  const collected = Math.random() > 0.3 ? amount : Math.floor(Math.random() * amount);
  const pending = amount - collected;
  const isPaid = collected === amount;
  const isOverdue = !isPaid && Math.random() > 0.5;

  return {
    id: `F${String(i + 1).padStart(4, '0')}`,
    studentId: student.id,
    studentName: student.name,
    amount,
    collected,
    pending,
    type: Math.random() > 0.5 ? 'academic' : 'non-academic',
    dueDate: new Date(2025, 11, 31).toISOString(),
    status: isPaid ? 'paid' : isOverdue ? 'overdue' : 'pending'
  };
});

export const recentActivities: Activity[] = [
  {
    id: '1',
    action: 'Student John Doe added to Grade 10',
    performedBy: 'Admin Sarah',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    type: 'student'
  },
  {
    id: '2',
    action: 'Fee payment received from Mary Smith',
    performedBy: 'Finance Team',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    type: 'fee'
  },
  {
    id: '3',
    action: 'New staff member Robert Brown joined Mathematics dept',
    performedBy: 'HR Admin',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    type: 'staff'
  },
  {
    id: '4',
    action: 'Academic Year 2024-2025 phase updated to Mid-Term',
    performedBy: 'Principal',
    timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    type: 'academic'
  },
  {
    id: '5',
    action: 'Student Emily Davis promoted to Grade 11',
    performedBy: 'Admin Sarah',
    timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
    type: 'student'
  }
];

export const academicYear: AcademicYear = {
  id: '1',
  year: '2024-2025',
  phase: 'Mid-Term',
  progress: 55,
  startDate: new Date(2024, 8, 1).toISOString(),
  endDate: new Date(2025, 5, 30).toISOString()
};

export const calculateFeeStats = () => {
  const totalAmount = fees.reduce((sum, fee) => sum + fee.amount, 0);
  const totalCollected = fees.reduce((sum, fee) => sum + fee.collected, 0);
  const totalPending = fees.reduce((sum, fee) => sum + fee.pending, 0);
  const overdueCount = fees.filter(fee => fee.status === 'overdue').length;
  const collectionPercentage = Math.round((totalCollected / totalAmount) * 100);

  return {
    totalAmount,
    totalCollected,
    totalPending,
    overdueCount,
    collectionPercentage,
    totalInvoices: fees.length,
  };
};

export const assets: AssetRecord[] = [
  {
    id: 'asset-1',
    assetId: 'AST-0001',
    name: 'Dell Latitude 5420',
    type: 'Tangible',
    category: 'Technology',
    department: 'Administration',
    location: 'Admin Block - IT Room',
    assignedTo: 'Radhika Sharma',
    assignedRole: 'Non-Teaching Staff',
    purchaseDate: '2022-04-12',
    value: 78000,
    status: 'Active',
    nextMaintenance: '2025-02-18',
    serialNumber: 'DL5420-1A8X9',
    vendor: 'TechSupply Solutions',
    warrantyEnds: '2025-04-11',
  },
  {
    id: 'asset-2',
    assetId: 'AST-0002',
    name: 'Chemistry Lab Spectrophotometer',
    type: 'Tangible',
    category: 'Lab Equipment',
    department: 'Science Labs',
    location: 'Block C - Lab 3',
    assignedTo: 'Vivek Mehra',
    assignedRole: 'Lab Instructor',
    purchaseDate: '2021-11-22',
    value: 215000,
    status: 'Under Service',
    nextMaintenance: '2024-12-05',
    serialNumber: 'LAB-SPECTRO-991',
    vendor: 'Precision Labs Pvt Ltd',
    warrantyEnds: '2024-11-21',
  },
  {
    id: 'asset-3',
    assetId: 'AST-0003',
    name: 'School Transport Van',
    type: 'Tangible',
    category: 'Vehicles',
    department: 'Transport',
    location: 'Transport Bay',
    purchaseDate: '2019-06-15',
    value: 950000,
    status: 'Active',
    nextMaintenance: '2024-11-28',
    vendor: 'Mahindra Fleet Solutions',
    warrantyEnds: '2022-06-14',
  },
  {
    id: 'asset-4',
    assetId: 'AST-0004',
    name: 'Adobe Creative Cloud License',
    type: 'Intangible',
    category: 'Software Licenses',
    department: 'Design Lab',
    location: 'Digital Media Studio',
    assignedTo: 'Creative Lab Workstations',
    purchaseDate: '2023-09-01',
    value: 48000,
    status: 'Active',
    nextMaintenance: '2024-09-01',
    serialNumber: 'ADOBE-CC-2023-44',
    vendor: 'Adobe India',
    warrantyEnds: '2024-08-31',
    documents: ['https://example.com/invoices/adobe-cc.pdf'],
  },
  {
    id: 'asset-5',
    assetId: 'AST-0005',
    name: 'Library Management System',
    type: 'Intangible',
    category: 'Software Licenses',
    department: 'Library',
    location: 'Library Server Rack',
    assignedTo: 'Library Ops Team',
    assignedRole: 'Librarian',
    purchaseDate: '2020-02-10',
    value: 125000,
    status: 'Active',
    nextMaintenance: '2024-10-20',
    serialNumber: 'LMS-ENT-552',
    vendor: 'LibraSoft Technologies',
    warrantyEnds: '2025-02-10',
  },
  {
    id: 'asset-6',
    assetId: 'AST-0006',
    name: '3D Printer (MakerBot Replicator)',
    type: 'Tangible',
    category: 'Lab Equipment',
    department: 'Innovation Lab',
    location: 'STEM Innovation Hub',
    assignedTo: 'Ananya Patel',
    assignedRole: 'Lab Instructor',
    purchaseDate: '2020-08-18',
    value: 185000,
    status: 'Disposed',
    nextMaintenance: '2023-08-18',
    serialNumber: 'MBR-3DP-2020',
    vendor: 'MakerBot India',
    warrantyEnds: '2023-08-17',
  },
];

export const assetBorrowLogs: AssetBorrowLog[] = [
  {
    id: 'log-1',
    logId: 'LOG-101',
    assetId: 'AST-0004',
    assetName: 'Adobe Creative Cloud License',
    borrower: 'Megha Singh',
    role: 'Teacher',
    borrowDate: '2024-09-10',
    expectedReturnDate: '2024-09-24',
    actualReturnDate: '2024-09-23',
    status: 'Returned',
    condition: 'Good',
    notes: 'Used for Art Week digital submissions',
  },
  {
    id: 'log-2',
    logId: 'LOG-102',
    assetId: 'AST-0002',
    assetName: 'Chemistry Lab Spectrophotometer',
    borrower: 'Grade 12 Science Team',
    role: 'Student',
    borrowDate: '2024-10-02',
    expectedReturnDate: '2024-10-05',
    status: 'Borrowed',
    condition: 'Good',
    notes: 'Practical exam preparation',
  },
  {
    id: 'log-3',
    logId: 'LOG-103',
    assetId: 'AST-0006',
    assetName: '3D Printer (MakerBot Replicator)',
    borrower: 'Innovation Club',
    role: 'Student',
    borrowDate: '2024-07-18',
    expectedReturnDate: '2024-07-28',
    actualReturnDate: '2024-07-28',
    status: 'Returned',
    condition: 'Damaged',
    notes: 'Extruder malfunction reported',
  },
];

export const assetMaintenanceRecords: AssetMaintenanceRecord[] = [
  {
    id: 'maint-1',
    assetId: 'AST-0003',
    assetName: 'School Transport Van',
    lastServiceDate: '2024-08-15',
    nextDueDate: '2024-11-28',
    vendor: 'City Motors Workshop',
    cost: 18500,
    status: 'Scheduled',
    frequency: 'Quarterly',
    notes: 'Engine tune-up and tyre alignment due',
  },
  {
    id: 'maint-2',
    assetId: 'AST-0002',
    assetName: 'Chemistry Lab Spectrophotometer',
    lastServiceDate: '2024-08-30',
    nextDueDate: '2024-12-05',
    vendor: 'Precision Labs Pvt Ltd',
    cost: 32000,
    status: 'Delayed',
    frequency: 'Bi-Annual',
    notes: 'Awaiting calibration engineer visit',
  },
  {
    id: 'maint-3',
    assetId: 'AST-0005',
    assetName: 'Library Management System',
    lastServiceDate: '2024-07-01',
    nextDueDate: '2024-10-20',
    vendor: 'LibraSoft Technologies',
    cost: 12000,
    status: 'Scheduled',
    frequency: 'Quarterly',
    notes: 'Security patch deployment planned',
  },
  {
    id: 'maint-4',
    assetId: 'AST-0006',
    assetName: '3D Printer (MakerBot Replicator)',
    lastServiceDate: '2023-07-15',
    nextDueDate: '2023-08-18',
    vendor: 'MakerBot India',
    cost: 45000,
    status: 'Completed',
    frequency: 'Annual',
    notes: 'Final service before decommissioning',
  },
];

export const assetTransactions: AssetTransactionRecord[] = [
  {
    id: 'txn-1',
    transactionId: 'TXN-5001',
    type: 'Purchase',
    assetId: 'AST-0001',
    assetName: 'Dell Latitude 5420',
    description: 'Procured for administrative digitalization',
    vendor: 'TechSupply Solutions',
    amount: 78000,
    invoiceFile: 'https://example.com/invoices/txn-5001.pdf',
    date: '2022-04-12',
    status: 'Paid',
    remarks: 'Includes extended warranty',
  },
  {
    id: 'txn-2',
    transactionId: 'TXN-5002',
    type: 'Service',
    assetId: 'AST-0002',
    assetName: 'Chemistry Lab Spectrophotometer',
    description: 'Calibration and optical alignment',
    vendor: 'Precision Labs Pvt Ltd',
    amount: 32000,
    date: '2024-08-30',
    status: 'Pending',
    remarks: 'Payment scheduled post inspection',
  },
  {
    id: 'txn-3',
    transactionId: 'TXN-5003',
    type: 'Replacement',
    assetId: 'AST-0006',
    assetName: '3D Printer (MakerBot Replicator)',
    description: 'Replacement of extruder and heating assembly',
    vendor: 'MakerBot India',
    amount: 48000,
    date: '2024-07-30',
    status: 'Paid',
    remarks: 'Damage reported by Innovation Club',
  },
  {
    id: 'txn-4',
    transactionId: 'TXN-5004',
    type: 'Disposal',
    assetId: 'AST-0006',
    assetName: '3D Printer (MakerBot Replicator)',
    description: 'Asset disposed after repeated failures',
    vendor: 'GreenRecycle Services',
    amount: 15000,
    date: '2024-09-15',
    status: 'Pending',
    remarks: 'Awaiting completion certificate',
  },
];
