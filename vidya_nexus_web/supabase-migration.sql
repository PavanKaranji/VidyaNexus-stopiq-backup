/*
  # Vidyanexus Complete Database Schema

  ## Overview
  Complete database setup for Vidyanexus School Management System including:
  - Student management with Aadhaar masking
  - Staff management with permission system
  - Invoice and fee management
  - Promotion workflow with audit logging
  - Timetable and holiday management
  - Draft/autosave support

  ## Tables Created
  1. **students** - Student records with personal, academic, and contact info
  2. **staff** - Staff records with professional details and system permissions
  3. **invoices** - Invoice generation and tracking
  4. **invoice_items** - Line items for invoices
  5. **promotions** - Student promotion records with audit trail
  6. **academic_years** - Academic year configuration
  7. **timetable_slots** - Timetable management (periods as columns)
  8. **holidays** - Holiday calendar
  9. **fee_structures** - Fee category definitions
  10. **form_drafts** - Auto-save drafts for forms
  11. **audit_logs** - System audit trail

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Permissive policies for development (should be tightened for production)
  - Aadhaar data masked/hashed
  - File storage in private buckets

  ## Notes
  - Student ID format: VXN-YYYY-CLASS-####
  - Staff ID format: VID-S-YYYY-####
  - Invoice ID format: INV-YYYY-MM-####
  - All timestamps in UTC
*/

-- ============================================================================
-- 1. STUDENTS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id TEXT UNIQUE NOT NULL,

  -- Personal Information
  full_name TEXT NOT NULL CHECK (length(full_name) >= 3),
  dob DATE NOT NULL CHECK (dob >= CURRENT_DATE - INTERVAL '25 years' AND dob <= CURRENT_DATE - INTERVAL '3 years'),
  gender TEXT NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
  blood_group TEXT CHECK (blood_group IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
  category TEXT,
  photo_url TEXT,

  -- Aadhaar (masked/hashed - never store plain)
  student_aadhaar_masked TEXT CHECK (student_aadhaar_masked IS NULL OR length(student_aadhaar_masked) = 12),
  father_aadhaar_masked TEXT CHECK (father_aadhaar_masked IS NULL OR length(father_aadhaar_masked) = 12),
  mother_aadhaar_masked TEXT CHECK (mother_aadhaar_masked IS NULL OR length(mother_aadhaar_masked) = 12),
  guardian_aadhaar_masked TEXT CHECK (guardian_aadhaar_masked IS NULL OR length(guardian_aadhaar_masked) = 12),

  -- Academic Details
  class TEXT NOT NULL,
  section TEXT,
  roll_no TEXT,
  admission_date DATE DEFAULT CURRENT_DATE,
  admission_number TEXT,
  previous_school TEXT,
  fee_category TEXT,
  scholarship_type TEXT,
  scholarship_amount NUMERIC(10, 2),

  -- Contact Information
  parent_name TEXT NOT NULL,
  parent_email TEXT CHECK (parent_email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  parent_phone TEXT NOT NULL CHECK (parent_phone ~ '^[0-9]{10}$'),
  alternate_phone TEXT CHECK (alternate_phone IS NULL OR alternate_phone ~ '^[0-9]{10}$'),

  -- Guardian (if different)
  is_guardian_same BOOLEAN DEFAULT true,
  guardian_name TEXT,
  guardian_phone TEXT CHECK (guardian_phone IS NULL OR guardian_phone ~ '^[0-9]{10}$'),
  guardian_email TEXT CHECK (guardian_email IS NULL OR guardian_email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),

  -- Emergency Contact
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT CHECK (emergency_contact_phone IS NULL OR emergency_contact_phone ~ '^[0-9]{10}$'),

  -- Address
  address JSONB,

  -- Documents & Consent
  documents JSONB DEFAULT '[]'::jsonb,
  consent_photo BOOLEAN DEFAULT false,

  -- Status & Metadata
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'alumni', 'transferred')),
  created_by UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  -- Unique constraint for roll number per class and section
  UNIQUE(class, section, roll_no)
);

-- Indexes for students
CREATE INDEX IF NOT EXISTS idx_students_class_section ON students(class, section);
CREATE INDEX IF NOT EXISTS idx_students_status ON students(status);
CREATE INDEX IF NOT EXISTS idx_students_parent_phone ON students(parent_phone);
CREATE INDEX IF NOT EXISTS idx_students_created_at ON students(created_at DESC);

-- ============================================================================
-- 2. STAFF TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS staff (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  staff_id TEXT UNIQUE NOT NULL,

  -- Personal Information
  full_name TEXT NOT NULL,
  dob DATE NOT NULL CHECK (dob <= CURRENT_DATE - INTERVAL '18 years'),
  gender TEXT NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
  photo_url TEXT,

  -- Contact
  contact_phone TEXT NOT NULL CHECK (contact_phone ~ '^[0-9]{10}$'),
  contact_email TEXT NOT NULL UNIQUE CHECK (contact_email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  address JSONB,

  -- Professional Information
  role TEXT NOT NULL CHECK (role IN ('Teacher', 'Non-Teaching', 'Admin', 'Principal', 'Management')),
  department TEXT,
  designation TEXT,
  employee_code TEXT UNIQUE,
  joining_date DATE NOT NULL,
  work_shift TEXT,
  qualifications TEXT[] DEFAULT ARRAY[]::TEXT[],

  -- System Access
  system_email TEXT UNIQUE CHECK (system_email IS NULL OR system_email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  system_permissions JSONB DEFAULT '[]'::jsonb,
  two_factor_enabled BOOLEAN DEFAULT false,

  -- Documents
  documents JSONB DEFAULT '[]'::jsonb,

  -- Badge & QR
  badge_qr_code TEXT,

  -- Status & Metadata
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'on_leave', 'terminated')),
  created_by UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for staff
CREATE INDEX IF NOT EXISTS idx_staff_role ON staff(role);
CREATE INDEX IF NOT EXISTS idx_staff_department ON staff(department);
CREATE INDEX IF NOT EXISTS idx_staff_status ON staff(status);
CREATE INDEX IF NOT EXISTS idx_staff_created_at ON staff(created_at DESC);

-- ============================================================================
-- 3. INVOICES TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  invoice_no TEXT UNIQUE NOT NULL,

  -- Recipient
  recipient_type TEXT NOT NULL CHECK (recipient_type IN ('student', 'staff')),
  recipient_id UUID NOT NULL,
  recipient_name TEXT NOT NULL,

  -- Amounts
  subtotal NUMERIC(10, 2) NOT NULL DEFAULT 0,
  discount_percentage NUMERIC(5, 2) DEFAULT 0,
  discount_amount NUMERIC(10, 2) DEFAULT 0,
  tax_amount NUMERIC(10, 2) DEFAULT 0,
  total_amount NUMERIC(10, 2) NOT NULL,
  paid_amount NUMERIC(10, 2) DEFAULT 0,
  balance NUMERIC(10, 2) GENERATED ALWAYS AS (total_amount - paid_amount) STORED,

  -- Dates
  issue_date DATE DEFAULT CURRENT_DATE,
  due_date DATE NOT NULL,
  paid_at TIMESTAMPTZ,

  -- Status
  status TEXT DEFAULT 'pending' CHECK (status IN ('paid', 'partial', 'pending', 'overdue', 'cancelled')),

  -- Payment
  payment_method TEXT CHECK (payment_method IN ('Cash', 'UPI', 'Bank Transfer', 'Card', 'Cheque')),
  transaction_id TEXT,
  payment_notes TEXT,

  -- Additional Info
  notes TEXT,
  academic_year TEXT,
  qr_code TEXT,

  -- Metadata
  created_by UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Invoice items table
CREATE TABLE IF NOT EXISTS invoice_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,

  description TEXT NOT NULL,
  category TEXT NOT NULL,
  quantity INTEGER DEFAULT 1 CHECK (quantity > 0),
  unit_price NUMERIC(10, 2) NOT NULL,
  discount_percentage NUMERIC(5, 2) DEFAULT 0,
  line_total NUMERIC(10, 2) NOT NULL,

  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for invoices
CREATE INDEX IF NOT EXISTS idx_invoices_recipient ON invoices(recipient_type, recipient_id);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON invoices(status);
CREATE INDEX IF NOT EXISTS idx_invoices_due_date ON invoices(due_date);
CREATE INDEX IF NOT EXISTS idx_invoices_created_at ON invoices(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_invoice_items_invoice_id ON invoice_items(invoice_id);

-- ============================================================================
-- 4. PROMOTIONS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS promotions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,

  -- Promotion Details
  from_class TEXT NOT NULL,
  from_section TEXT,
  to_class TEXT NOT NULL,
  to_section TEXT,
  from_year TEXT NOT NULL,
  to_year TEXT NOT NULL,

  -- Action
  action TEXT NOT NULL CHECK (action IN ('promoted', 'held_back', 'probation', 'under_review', 'transferred')),

  -- Academic Performance
  cumulative_gpa NUMERIC(4, 2),
  attendance_percentage NUMERIC(5, 2),
  passing_status BOOLEAN,
  fee_clear_status BOOLEAN,

  -- Approval & Override
  processed_by UUID,
  processed_at TIMESTAMPTZ DEFAULT NOW(),
  approved_by UUID,
  approved_at TIMESTAMPTZ,
  reason_override TEXT,

  -- Audit Trail
  audit_log JSONB DEFAULT '{}'::jsonb,

  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for promotions
CREATE INDEX IF NOT EXISTS idx_promotions_student_id ON promotions(student_id);
CREATE INDEX IF NOT EXISTS idx_promotions_from_year ON promotions(from_year);
CREATE INDEX IF NOT EXISTS idx_promotions_action ON promotions(action);
CREATE INDEX IF NOT EXISTS idx_promotions_processed_at ON promotions(processed_at DESC);

-- ============================================================================
-- 5. ACADEMIC YEARS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS academic_years (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  year TEXT NOT NULL UNIQUE,

  -- Phase & Progress
  phase TEXT CHECK (phase IN ('Enrollment', 'Mid-Term', 'Promotion')),
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),

  -- Dates
  start_date DATE NOT NULL,
  end_date DATE NOT NULL CHECK (end_date > start_date),

  -- Configuration
  min_attendance INTEGER DEFAULT 75 CHECK (min_attendance >= 0 AND min_attendance <= 100),
  passing_marks INTEGER DEFAULT 40 CHECK (passing_marks >= 0 AND passing_marks <= 100),
  auto_promote BOOLEAN DEFAULT false,

  -- Class Mapping
  class_mapping JSONB DEFAULT '{}'::jsonb,

  -- Status
  is_active BOOLEAN DEFAULT true,

  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_academic_years_active ON academic_years(is_active, year);

-- ============================================================================
-- 6. TIMETABLE SLOTS TABLE (Periods as Columns)
-- ============================================================================

CREATE TABLE IF NOT EXISTS timetable_slots (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  -- Grid Position (Day = Row, Period = Column)
  day TEXT NOT NULL CHECK (day IN ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday')),
  period INTEGER NOT NULL CHECK (period >= 1 AND period <= 10),

  -- Class & Subject
  class TEXT NOT NULL,
  section TEXT,
  subject TEXT,
  teacher TEXT,
  teacher_id UUID REFERENCES staff(id) ON DELETE SET NULL,
  room TEXT,

  -- Time
  start_time TIME,
  end_time TIME CHECK (end_time > start_time),

  -- Metadata
  academic_year TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  -- Unique constraint: one slot per day/period/class/section
  UNIQUE(day, period, class, section, academic_year)
);

CREATE INDEX IF NOT EXISTS idx_timetable_class_section ON timetable_slots(class, section);
CREATE INDEX IF NOT EXISTS idx_timetable_teacher ON timetable_slots(teacher_id);
CREATE INDEX IF NOT EXISTS idx_timetable_day_period ON timetable_slots(day, period);

-- ============================================================================
-- 7. HOLIDAYS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS holidays (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  title TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL CHECK (end_date >= start_date),
  type TEXT CHECK (type IN ('official', 'academic', 'event', 'optional')),
  description TEXT,
  affected_classes TEXT[] DEFAULT ARRAY[]::TEXT[],

  -- Metadata
  academic_year TEXT,
  created_by UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_holidays_dates ON holidays(start_date, end_date);
CREATE INDEX IF NOT EXISTS idx_holidays_year ON holidays(academic_year);

-- ============================================================================
-- 8. FEE STRUCTURES TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS fee_structures (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  category TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('academic', 'non-academic', 'transport', 'hostel', 'exam', 'library', 'sports', 'other')),
  amount NUMERIC(10, 2) NOT NULL CHECK (amount >= 0),

  -- Applicability
  applicable_to TEXT[] DEFAULT ARRAY[]::TEXT[],
  academic_year TEXT,

  -- Dates
  due_date DATE,
  valid_from DATE DEFAULT CURRENT_DATE,
  valid_to DATE,

  -- Status
  is_active BOOLEAN DEFAULT true,

  -- Metadata
  description TEXT,
  created_by UUID,
  updated_by UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fee_structures_type ON fee_structures(type);
CREATE INDEX IF NOT EXISTS idx_fee_structures_year ON fee_structures(academic_year);
CREATE INDEX IF NOT EXISTS idx_fee_structures_active ON fee_structures(is_active);

-- ============================================================================
-- 9. FORM DRAFTS TABLE (Auto-save)
-- ============================================================================

CREATE TABLE IF NOT EXISTS form_drafts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  user_id UUID NOT NULL,
  form_type TEXT NOT NULL CHECK (form_type IN ('add_student', 'add_staff', 'edit_student', 'edit_staff', 'invoice')),
  draft_key TEXT NOT NULL,

  -- Draft Data
  data JSONB NOT NULL DEFAULT '{}'::jsonb,

  -- Metadata
  last_saved_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(user_id, form_type, draft_key)
);

CREATE INDEX IF NOT EXISTS idx_form_drafts_user ON form_drafts(user_id, form_type);

-- ============================================================================
-- 10. AUDIT LOGS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  -- Who & When
  user_id UUID,
  user_name TEXT,
  user_role TEXT,
  timestamp TIMESTAMPTZ DEFAULT NOW(),

  -- What
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,

  -- Changes
  old_data JSONB,
  new_data JSONB,
  changes JSONB,

  -- Context
  ip_address INET,
  user_agent TEXT,
  notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_timestamp ON audit_logs(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs(action);

-- ============================================================================
-- ROW LEVEL SECURITY
-- ============================================================================

ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE promotions ENABLE ROW LEVEL SECURITY;
ALTER TABLE academic_years ENABLE ROW LEVEL SECURITY;
ALTER TABLE timetable_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE holidays ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_structures ENABLE ROW LEVEL SECURITY;
ALTER TABLE form_drafts ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Permissive policies for development (tighten for production)
CREATE POLICY "Allow all operations on students" ON students FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on staff" ON staff FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on invoices" ON invoices FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on invoice_items" ON invoice_items FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on promotions" ON promotions FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on academic_years" ON academic_years FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on timetable_slots" ON timetable_slots FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on holidays" ON holidays FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on fee_structures" ON fee_structures FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on form_drafts" ON form_drafts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on audit_logs" ON audit_logs FOR ALL USING (true) WITH CHECK (true);

-- ============================================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_students_updated_at BEFORE UPDATE ON students
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_staff_updated_at BEFORE UPDATE ON staff
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_invoices_updated_at BEFORE UPDATE ON invoices
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_academic_years_updated_at BEFORE UPDATE ON academic_years
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_timetable_slots_updated_at BEFORE UPDATE ON timetable_slots
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_holidays_updated_at BEFORE UPDATE ON holidays
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_fee_structures_updated_at BEFORE UPDATE ON fee_structures
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to generate student ID
CREATE OR REPLACE FUNCTION generate_student_id(p_class TEXT, p_year INTEGER)
RETURNS TEXT AS $$
DECLARE
  v_count INTEGER;
  v_student_id TEXT;
BEGIN
  -- Get count of students in this class/year
  SELECT COUNT(*) INTO v_count
  FROM students
  WHERE class = p_class AND EXTRACT(YEAR FROM created_at) = p_year;

  -- Format: VXN-YYYY-CLASS-####
  v_student_id := 'VXN-' || p_year || '-' || UPPER(p_class) || '-' || LPAD((v_count + 1)::TEXT, 4, '0');

  RETURN v_student_id;
END;
$$ LANGUAGE plpgsql;

-- Function to generate staff ID
CREATE OR REPLACE FUNCTION generate_staff_id(p_year INTEGER)
RETURNS TEXT AS $$
DECLARE
  v_count INTEGER;
  v_staff_id TEXT;
BEGIN
  SELECT COUNT(*) INTO v_count
  FROM staff
  WHERE EXTRACT(YEAR FROM created_at) = p_year;

  -- Format: VID-S-YYYY-####
  v_staff_id := 'VID-S-' || p_year || '-' || LPAD((v_count + 1)::TEXT, 4, '0');

  RETURN v_staff_id;
END;
$$ LANGUAGE plpgsql;

-- Function to generate invoice number
CREATE OR REPLACE FUNCTION generate_invoice_no(p_year INTEGER, p_month INTEGER)
RETURNS TEXT AS $$
DECLARE
  v_count INTEGER;
  v_invoice_no TEXT;
BEGIN
  SELECT COUNT(*) INTO v_count
  FROM invoices
  WHERE EXTRACT(YEAR FROM created_at) = p_year
    AND EXTRACT(MONTH FROM created_at) = p_month;

  -- Format: INV-YYYY-MM-####
  v_invoice_no := 'INV-' || p_year || '-' || LPAD(p_month::TEXT, 2, '0') || '-' || LPAD((v_count + 1)::TEXT, 4, '0');

  RETURN v_invoice_no;
END;
$$ LANGUAGE plpgsql;

-- Function to auto-update invoice status based on due date
CREATE OR REPLACE FUNCTION update_invoice_status()
RETURNS void AS $$
BEGIN
  UPDATE invoices
  SET status = 'overdue'
  WHERE status IN ('pending', 'partial')
    AND due_date < CURRENT_DATE
    AND balance > 0;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- SEED DATA (Optional - for testing)
-- ============================================================================

-- Insert sample academic year
INSERT INTO academic_years (year, phase, start_date, end_date, is_active)
VALUES ('2024-2025', 'Mid-Term', '2024-04-01', '2025-03-31', true)
ON CONFLICT (year) DO NOTHING;

-- Insert sample fee structures
INSERT INTO fee_structures (category, type, amount, academic_year, applicable_to)
VALUES
  ('Tuition Fee', 'academic', 5000.00, '2024-2025', ARRAY['All']),
  ('Lab Fee', 'academic', 1000.00, '2024-2025', ARRAY['9', '10', '11', '12']),
  ('Library Fee', 'library', 500.00, '2024-2025', ARRAY['All']),
  ('Sports Fee', 'sports', 800.00, '2024-2025', ARRAY['All'])
ON CONFLICT DO NOTHING;

-- ============================================================================
-- STORAGE BUCKETS (Run these separately in Supabase Dashboard > Storage)
-- ============================================================================

/*
Create the following storage buckets in Supabase Dashboard:
1. student-photos (private)
2. student-documents (private)
3. staff-photos (private)
4. staff-documents (private)
5. invoices (private)

Storage policies should restrict access based on user roles.
*/
