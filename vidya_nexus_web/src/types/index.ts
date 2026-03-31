import { Role } from '../auth/roles';

export type UserRole = Role;

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  class: string;
  enrollmentDate: string;
  photo?: string;
  bloodGroup?: string;
  gender?: string;
  dob?: string;
  rollNo?: string;
  parentName?: string;
  parentPhone?: string;
}

export interface Staff {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  joinDate: string;
  photo?: string;
  dob?: string;
  gender?: string;
  phone?: string;
  address?: string;
  qualifications?: string[];
  designation?: string;
  employeeCode?: string;
  systemPermissions?: string[];
}

export interface StaffFormData {
  name: string;
  dob: string;
  gender: 'male' | 'female' | 'other';
  photo?: File | string;
  role: 'lab-instructor' | 'non-teaching' | 'management-head' | 'accountant' | 'principal';
  department: string;
  joiningDate: string;
  qualifications: string[];
  designation: string;
  employeeCode: string;
  email: string;
  phone: string;
  address: string;
  systemPermissions: string[];
}

export interface Fee {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  collected: number;
  pending: number;
  type: 'academic' | 'non-academic';
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
}

export interface Activity {
  id: string;
  action: string;
  performedBy: string;
  timestamp: string;
  type: 'student' | 'staff' | 'fee' | 'academic';
}

export interface AcademicYear {
  id: string;
  year: string;
  phase: 'Enrollment' | 'Mid-Term' | 'Promotion';
  progress: number;
  startDate: string;
  endDate: string;
  holidays?: string[];
  minAttendance?: number;
  passingMarks?: number;
  autoPromote?: boolean;
  classMapping?: Record<string, string>;
}

export interface FeeStructure {
  id: string;
  category: string;
  amount: number;
  dueDate: string;
  applicableTo: string[];
  type: 'academic' | 'non-academic';
  academicYear: string;
  subFees?: FeeStructure[];
  createdBy?: string;
  updatedBy?: string;
  updatedAt?: string;
}

export interface TimetableSlot {
  id: string;
  day: string;
  period: number;
  class: string;
  subject: string;
  teacher: string;
  room: string;
  startTime: string;
  endTime: string;
}

export interface TimetableConflict {
  slotId: string;
  type: 'teacher' | 'room';
  conflictingSlots: string[];
  message: string;
}

export interface Holiday {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  type: 'official' | 'academic' | 'event';
  description: string;
  affectedClasses?: string[];
}

export type AssetType = 'Tangible' | 'Intangible';
export type AssetStatus = 'Active' | 'Under Service' | 'Disposed';

export interface AssetRecord {
  id: string;
  assetId: string;
  name: string;
  type: AssetType;
  category: string;
  department: string;
  location: string;
  assignedTo?: string;
  assignedRole?: string;
  purchaseDate: string;
  value: number;
  status: AssetStatus;
  nextMaintenance?: string;
  serialNumber?: string;
  vendor?: string;
  warrantyEnds?: string;
  documents?: string[];
}

export type BorrowStatus = 'Borrowed' | 'Returned' | 'Overdue';
export type BorrowCondition = 'Good' | 'Damaged' | 'Replaced';

export interface AssetBorrowLog {
  id: string;
  logId: string;
  assetId: string;
  assetName: string;
  borrower: string;
  role: string;
  borrowDate: string;
  expectedReturnDate: string;
  actualReturnDate?: string;
  status: BorrowStatus;
  condition: BorrowCondition;
  notes?: string;
}

export type MaintenanceStatus = 'Scheduled' | 'Completed' | 'Delayed';

export interface AssetMaintenanceRecord {
  id: string;
  assetId: string;
  assetName: string;
  lastServiceDate: string;
  nextDueDate: string;
  vendor: string;
  cost: number;
  status: MaintenanceStatus;
  notes?: string;
  frequency: 'Monthly' | 'Quarterly' | 'Annual' | 'Bi-Annual';
}

export type TransactionType = 'Purchase' | 'Service' | 'Replacement' | 'Disposal';
export type TransactionStatus = 'Paid' | 'Pending';

export interface AssetTransactionRecord {
  id: string;
  transactionId: string;
  type: TransactionType;
  assetId: string;
  assetName: string;
  description: string;
  vendor: string;
  amount: number;
  invoiceFile?: string;
  date: string;
  status: TransactionStatus;
  remarks?: string;
}

export interface StudentFormData {
  fullName: string;
  dob: string;
  gender: 'male' | 'female' | 'other';
  photo?: File | string;
  bloodGroup: string;
  category: string;
  studentAadhaar?: string;
  fatherAadhaar?: string;
  motherAadhaar?: string;
  guardianAadhaar?: string;
  class: string;
  section: string;
  admissionDate: string;
  rollNo: string;
  admissionType: 'regular' | 'transfer';
  previousSchool?: string;
  feeCategory: string;
  scholarshipAmount?: number;
  scholarshipType?: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  alternatePhone?: string;
  isGuardianSameAsParent: boolean;
  guardianName?: string;
  guardianPhone?: string;
  guardianEmail?: string;
  addressLine1: string;
  city: string;
  state: string;
  pincode: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelation: string;
  photoConsent: boolean;
  dataConsent: boolean;
}
