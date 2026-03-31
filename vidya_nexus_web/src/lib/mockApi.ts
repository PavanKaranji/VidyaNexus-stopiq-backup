import { students as studentSeed, staff as staffSeed } from '../data/mockData';

export interface StudentRecord {
  id: string;
  student_id: string;
  full_name: string;
  class: string;
  section: string;
  email?: string;
  guardian_name?: string;
  admission_no?: string;
  enrollment_date?: string;
  photo_url?: string;
  document_urls?: string[];
}

export interface StaffRecord {
  id: string;
  staff_id: string;
  full_name: string;
  role: string;
  department?: string;
  email?: string;
}

export interface InvoiceItem {
  invoice_id: string;
  description: string;
  category: string;
  quantity: number;
  unit_price: number;
  discount_percentage: number;
  line_total: number;
}

export interface Invoice {
  id: string;
  invoice_no: string;
  recipient_type: 'student' | 'staff';
  recipient_id: string;
  recipient_name: string;
  subtotal: number;
  discount_percentage: number;
  discount_amount: number;
  tax_amount: number;
  total_amount: number;
  paid_amount: number;
  balance: number;
  due_date: string;
  notes?: string;
  status: 'pending' | 'partial' | 'paid' | 'overdue';
  academic_year: string;
  qr_code: string;
  created_at: string;
  updated_at: string;
  items: InvoiceItem[];
}

export interface Promotion {
  student_id: string;
  from_class: string;
  from_section?: string;
  to_class: string;
  to_section?: string;
  from_year: string;
  to_year: string;
  action: 'promoted' | 'held_back' | 'current';
  cumulative_gpa?: number;
  attendance_percentage?: number;
  passing_status?: boolean;
  fee_clear_status?: boolean;
  processed_by?: string;
  audit_log?: Record<string, unknown>;
}

interface MockStore {
  students: StudentRecord[];
  staff: StaffRecord[];
  invoices: Invoice[];
  promotions: Promotion[];
}

const STORE_KEY = 'vidyanexus_mock_store_v1';

const seedStudents: StudentRecord[] = studentSeed.slice(0, 120).map((student, index) => ({
  id: student.id,
  student_id: student.id,
  full_name: student.name,
  class: student.class,
  section: ['A', 'B', 'C', 'D'][index % 4],
  email: student.email,
  guardian_name: `Parent ${index + 1}`,
  admission_no: student.id,
  enrollment_date: student.enrollmentDate,
}));

const seedStaff: StaffRecord[] = staffSeed.slice(0, 60).map((member) => ({
  id: member.id,
  staff_id: member.id,
  full_name: member.name,
  role: member.role,
  department: member.department,
  email: member.email,
}));

const defaultStore: MockStore = {
  students: seedStudents,
  staff: seedStaff,
  invoices: [],
  promotions: [],
};

const loadStore = (): MockStore => {
  if (typeof window === 'undefined') {
    return { ...defaultStore, invoices: [...defaultStore.invoices] };
  }

  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(defaultStore));
      return { ...defaultStore, invoices: [] };
    }
    const parsed = JSON.parse(raw) as Partial<MockStore>;
    return {
      students: parsed.students ?? defaultStore.students,
      staff: parsed.staff ?? defaultStore.staff,
      invoices: parsed.invoices ?? [],
      promotions: parsed.promotions ?? [],
    };
  } catch (error) {
    console.error('Failed to load mock store', error);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORE_KEY);
    }
    return { ...defaultStore, invoices: [] };
  }
};

const saveStore = (store: MockStore) => {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORE_KEY, JSON.stringify(store));
};

const generateId = (prefix: string) => {
  const random = typeof globalThis !== 'undefined' && globalThis.crypto && 'randomUUID' in globalThis.crypto
    ? globalThis.crypto.randomUUID()
    : Math.random().toString(36).slice(2, 11);
  return `${prefix}-${random}`;
};

const ensureStore = (): MockStore => {
  const snapshot = loadStore();
  return snapshot;
};

export const studentService = {
  async getAll(): Promise<StudentRecord[]> {
    const store = ensureStore();
    return [...store.students];
  },
  async create(student: Omit<StudentRecord, 'id' | 'student_id'>): Promise<StudentRecord> {
    const store = ensureStore();
    const id = generateId('S');
    const record: StudentRecord = {
      ...student,
      id,
      student_id: id,
    };
    const updatedStore: MockStore = {
      ...store,
      students: [record, ...store.students],
    };
    saveStore(updatedStore);
    return record;
  },
};

export const staffService = {
  async getAll(): Promise<StaffRecord[]> {
    const store = ensureStore();
    return [...store.staff];
  },
  async create(staff: Omit<StaffRecord, 'id' | 'staff_id'> & { staff_id?: string }): Promise<StaffRecord> {
    const store = ensureStore();
    const id = generateId('STF');
    const record: StaffRecord = {
      ...staff,
      id,
      staff_id: staff.staff_id ?? id,
    };
    const updatedStore: MockStore = {
      ...store,
      staff: [record, ...store.staff],
    };
    saveStore(updatedStore);
    return record;
  },
};

export const invoiceService = {
  async getAll(): Promise<Invoice[]> {
    const store = ensureStore();
    return [...store.invoices];
  },
  async create(
    invoice: Omit<Invoice, 'id' | 'invoice_no' | 'created_at' | 'updated_at' | 'items'>,
    items: InvoiceItem[]
  ): Promise<Invoice> {
    const store = ensureStore();
    const timestamp = new Date().toISOString();
    const id = generateId('INV');
    const invoiceNo = `INV-${new Date().getFullYear()}-${String(store.invoices.length + 1).padStart(4, '0')}`;
    const record: Invoice = {
      ...invoice,
      id,
      invoice_no: invoiceNo,
      created_at: timestamp,
      updated_at: timestamp,
      items: items.map((item) => ({ ...item, invoice_id: id })),
    };
    const updatedStore: MockStore = {
      ...store,
      invoices: [record, ...store.invoices],
    };
    saveStore(updatedStore);
    return record;
  },
};

export const promotionService = {
  async bulkCreate(promotions: Promotion[]): Promise<void> {
    const store = ensureStore();
    const updatedStore: MockStore = {
      ...store,
      promotions: [...promotions, ...store.promotions],
    };
    saveStore(updatedStore);
  },
};

export const uploadFile = async (bucket: string, path: string, _file: File): Promise<{ path: string; url: string }> => {
  const url = `mock://${bucket}/${path}`;
  return { path, url };
};
