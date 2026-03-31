/*
  ============================================================================
  VIDYANEXUS - SIMPLE DATABASE SETUP (Matches UI/UX Exactly)
  ============================================================================

  This script creates a database that EXACTLY matches what your frontend expects.
  No multi-tenant complexity - just simple, flat tables.

  Run this ENTIRE script in Supabase SQL Editor.

  What this creates:
  - All base tables matching your forms
  - Sample data to test with
  - RLS policies (permissive for development)
  - Indexes for performance
  - Auto-update triggers

  Estimated run time: 5-10 seconds

  ============================================================================
*/

-- ============================================================================
-- STEP 1: DROP EXISTING TABLES (Clean Slate)
-- ============================================================================

DROP TABLE IF EXISTS invoice_items CASCADE;
DROP TABLE IF EXISTS invoices CASCADE;
DROP TABLE IF EXISTS payments CASCADE;
DROP TABLE IF EXISTS promotions CASCADE;
DROP TABLE IF EXISTS staff CASCADE;
DROP TABLE IF EXISTS students CASCADE;
DROP TABLE IF EXISTS fee_structures CASCADE;
DROP TABLE IF EXISTS academic_years CASCADE;
DROP TABLE IF EXISTS holidays CASCADE;
DROP TABLE IF EXISTS timetable_slots CASCADE;
DROP TABLE IF EXISTS attendance CASCADE;
DROP TABLE IF EXISTS activity_logs CASCADE;

-- ============================================================================
-- STEP 2: CREATE TABLES
-- ============================================================================

-- 1. STUDENTS TABLE
CREATE TABLE students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id TEXT UNIQUE NOT NULL,

  -- Personal Information
  full_name TEXT NOT NULL,
  dob DATE NOT NULL,
  gender TEXT NOT NULL,
  blood_group TEXT,
  category TEXT,
  photo_url TEXT,

  -- Aadhaar (masked)
  student_aadhaar_masked TEXT,
  father_aadhaar_masked TEXT,
  mother_aadhaar_masked TEXT,
  guardian_aadhaar_masked TEXT,

  -- Academic Details
  "class" TEXT NOT NULL,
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
  parent_email TEXT,
  parent_phone TEXT NOT NULL,
  alternate_phone TEXT,

  -- Guardian
  is_guardian_same BOOLEAN DEFAULT true,
  guardian_name TEXT,
  guardian_phone TEXT,
  guardian_email TEXT,

  -- Emergency Contact
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,

  -- Address & Documents
  address JSONB,
  documents JSONB DEFAULT '[]'::jsonb,
  consent_photo BOOLEAN DEFAULT false,

  -- Status & Metadata
  status TEXT DEFAULT 'active',
  created_by UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. STAFF TABLE
CREATE TABLE staff (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  staff_id TEXT UNIQUE NOT NULL,

  -- Personal Information
  full_name TEXT NOT NULL,
  dob DATE NOT NULL,
  gender TEXT NOT NULL,
  photo_url TEXT,

  -- Contact
  contact_phone TEXT NOT NULL,
  contact_email TEXT NOT NULL UNIQUE,
  address JSONB,

  -- Professional Information
  role TEXT NOT NULL,
  department TEXT,
  designation TEXT,
  employee_code TEXT UNIQUE,
  joining_date DATE NOT NULL,
  work_shift TEXT,
  qualifications TEXT[] DEFAULT ARRAY[]::TEXT[],

  -- System Access
  system_email TEXT UNIQUE,
  system_permissions JSONB DEFAULT '[]'::jsonb,
  two_factor_enabled BOOLEAN DEFAULT false,

  -- Documents
  documents JSONB DEFAULT '[]'::jsonb,
  badge_qr_code TEXT,

  -- Status & Metadata
  status TEXT DEFAULT 'active',
  created_by UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. INVOICES TABLE
CREATE TABLE invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  invoice_no TEXT UNIQUE NOT NULL,

  -- Recipient
  recipient_type TEXT NOT NULL,
  recipient_id UUID NOT NULL,
  recipient_name TEXT NOT NULL,

  -- Amounts (INR)
  subtotal NUMERIC(10, 2) NOT NULL DEFAULT 0,
  discount_percentage NUMERIC(5, 2) DEFAULT 0,
  discount_amount NUMERIC(10, 2) DEFAULT 0,
  tax_amount NUMERIC(10, 2) DEFAULT 0,
  total_amount NUMERIC(10, 2) NOT NULL,
  paid_amount NUMERIC(10, 2) DEFAULT 0,
  balance NUMERIC(10, 2) GENERATED ALWAYS AS (total_amount - paid_amount) STORED,

  -- Currency
  currency TEXT DEFAULT 'INR',

  -- Dates
  issue_date DATE DEFAULT CURRENT_DATE,
  due_date DATE NOT NULL,
  paid_at TIMESTAMPTZ,

  -- Status
  status TEXT DEFAULT 'pending',

  -- Payment
  payment_method TEXT,
  transaction_id TEXT,
  payment_notes TEXT,

  -- Other
  notes TEXT,
  academic_year TEXT,
  qr_code TEXT,

  -- Metadata
  created_by UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. INVOICE ITEMS TABLE
CREATE TABLE invoice_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,

  description TEXT NOT NULL,
  category TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price NUMERIC(10, 2) NOT NULL,
  discount_percentage NUMERIC(5, 2) DEFAULT 0,
  line_total NUMERIC(10, 2) GENERATED ALWAYS AS (
    (quantity * unit_price) * (1 - discount_percentage / 100)
  ) STORED,

  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. PAYMENTS TABLE
CREATE TABLE payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,

  amount NUMERIC(10, 2) NOT NULL,
  method TEXT NOT NULL,
  transaction_ref TEXT,
  notes TEXT,

  paid_on TIMESTAMPTZ DEFAULT NOW(),
  recorded_by UUID,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. PROMOTIONS TABLE
CREATE TABLE promotions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID NOT NULL,

  -- Class Transition
  from_class TEXT NOT NULL,
  from_section TEXT,
  to_class TEXT NOT NULL,
  to_section TEXT,

  -- Academic Year
  from_year TEXT NOT NULL,
  to_year TEXT NOT NULL,

  -- Action
  action TEXT NOT NULL,

  -- Performance Metrics
  cumulative_gpa NUMERIC(4, 2),
  attendance_percentage NUMERIC(5, 2),
  passing_status BOOLEAN,
  fee_clear_status BOOLEAN,

  -- Approval
  processed_by UUID,
  processed_at TIMESTAMPTZ DEFAULT NOW(),
  approved_by UUID,
  approved_at TIMESTAMPTZ,

  -- Notes
  reason_override TEXT,
  audit_log JSONB DEFAULT '[]'::jsonb
);

-- 7. FEE STRUCTURES TABLE
CREATE TABLE fee_structures (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  category TEXT NOT NULL,
  amount NUMERIC(10, 2) NOT NULL,
  due_date DATE,
  applicable_to TEXT[] DEFAULT ARRAY[]::TEXT[],
  type TEXT NOT NULL,
  academic_year TEXT,

  -- Sub-fees
  parent_id UUID REFERENCES fee_structures(id) ON DELETE CASCADE,

  -- Audit
  created_by TEXT,
  updated_by TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. ACADEMIC YEARS TABLE
CREATE TABLE academic_years (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  year TEXT UNIQUE NOT NULL,
  phase TEXT,
  progress INTEGER DEFAULT 0,

  start_date DATE NOT NULL,
  end_date DATE NOT NULL,

  -- Configuration
  holidays TEXT[] DEFAULT ARRAY[]::TEXT[],
  min_attendance INTEGER DEFAULT 75,
  passing_marks INTEGER DEFAULT 40,
  auto_promote BOOLEAN DEFAULT false,

  -- Class Mapping
  class_mapping JSONB DEFAULT '{}'::jsonb,

  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. HOLIDAYS TABLE
CREATE TABLE holidays (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  title TEXT NOT NULL,
  description TEXT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  type TEXT,

  affected_classes TEXT[] DEFAULT ARRAY[]::TEXT[],

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. TIMETABLE SLOTS TABLE
CREATE TABLE timetable_slots (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  day TEXT NOT NULL,
  period INTEGER NOT NULL,

  "class" TEXT NOT NULL,
  subject TEXT NOT NULL,
  teacher TEXT NOT NULL,
  room TEXT,

  start_time TIME NOT NULL,
  end_time TIME NOT NULL,

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(day, period, "class")
);

-- 11. ATTENDANCE TABLE
CREATE TABLE attendance (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  "class" TEXT NOT NULL,
  section TEXT,

  date DATE NOT NULL,
  period INTEGER,
  status TEXT NOT NULL,

  taken_by UUID,
  taken_at TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(student_id, date, period)
);

-- 12. ACTIVITY LOGS TABLE
CREATE TABLE activity_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  action TEXT NOT NULL,
  performed_by TEXT NOT NULL,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  type TEXT NOT NULL,

  details JSONB DEFAULT '{}'::jsonb
);

-- ============================================================================
-- STEP 3: CREATE INDEXES
-- ============================================================================

CREATE INDEX idx_students_class_section ON students("class", section);
CREATE INDEX idx_students_status ON students(status);
CREATE INDEX idx_invoices_recipient ON invoices(recipient_type, recipient_id);
CREATE INDEX idx_invoices_status ON invoices(status);
CREATE INDEX idx_invoice_items_invoice_id ON invoice_items(invoice_id);
CREATE INDEX idx_timetable_class ON timetable_slots("class");
CREATE INDEX idx_attendance_student_id ON attendance(student_id);
CREATE INDEX idx_attendance_date ON attendance(date);

-- ============================================================================
-- STEP 4: CREATE AUTO-UPDATE TRIGGERS
-- ============================================================================

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_students_updated_at BEFORE UPDATE ON students
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_staff_updated_at BEFORE UPDATE ON staff
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_invoices_updated_at BEFORE UPDATE ON invoices
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================================
-- STEP 5: ENABLE RLS (Permissive for Development)
-- ============================================================================

ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE promotions ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_structures ENABLE ROW LEVEL SECURITY;
ALTER TABLE academic_years ENABLE ROW LEVEL SECURITY;
ALTER TABLE holidays ENABLE ROW LEVEL SECURITY;
ALTER TABLE timetable_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Allow all authenticated users (for development)
CREATE POLICY "Allow all authenticated" ON students FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all authenticated" ON staff FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all authenticated" ON invoices FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all authenticated" ON invoice_items FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all authenticated" ON payments FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all authenticated" ON promotions FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all authenticated" ON fee_structures FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all authenticated" ON academic_years FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all authenticated" ON holidays FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all authenticated" ON timetable_slots FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all authenticated" ON attendance FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow all authenticated" ON activity_logs FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ============================================================================
-- STEP 6: INSERT SAMPLE DATA
-- ============================================================================

-- Sample Academic Year
INSERT INTO academic_years (year, phase, progress, start_date, end_date, is_active, class_mapping)
VALUES (
  '2024-2025',
  'Mid-Term',
  55,
  '2024-06-01',
  '2025-05-31',
  true,
  '{"Class 1": "Class 2", "Class 10": "Class 11", "Class 11": "Class 12"}'
);

-- Sample Holidays
INSERT INTO holidays (title, start_date, end_date, type)
VALUES
  ('Republic Day', '2025-01-26', '2025-01-26', 'official'),
  ('Annual Sports Day', '2025-02-15', '2025-02-15', 'event'),
  ('Summer Vacation', '2025-05-15', '2025-06-14', 'academic');

-- Sample Fee Structures
INSERT INTO fee_structures (category, amount, due_date, applicable_to, type, academic_year)
VALUES
  ('Tuition Fee - Term 1', 25000, '2024-09-30', ARRAY['Class 10', 'Class 11', 'Class 12'], 'academic', '2024-2025'),
  ('Library Fee', 2000, '2024-08-31', ARRAY['All'], 'academic', '2024-2025'),
  ('Sports Fee', 3000, '2024-08-31', ARRAY['All'], 'non-academic', '2024-2025');

-- Sample Students
INSERT INTO students (student_id, full_name, dob, gender, blood_group, "class", section, roll_no, parent_name, parent_phone, status)
VALUES
  ('VXN-2024-10-0001', 'Aarav Sharma', '2009-05-15', 'Male', 'O+', 'Class 10', 'A', '001', 'Rajesh Sharma', '9876543210', 'active'),
  ('VXN-2024-10-0002', 'Diya Patel', '2009-08-22', 'Female', 'B+', 'Class 10', 'A', '002', 'Amit Patel', '9876543211', 'active'),
  ('VXN-2024-11-0001', 'Rohan Kumar', '2008-03-10', 'Male', 'A+', 'Class 11', 'B', '001', 'Suresh Kumar', '9876543212', 'active');

-- Sample Staff
INSERT INTO staff (staff_id, full_name, dob, gender, contact_phone, contact_email, role, department, joining_date, status)
VALUES
  ('VID-S-2024-0001', 'Dr. Anjali Verma', '1985-04-12', 'Female', '9800000001', 'anjali.verma@vidyanexus.com', 'Teacher', 'Science', '2020-06-01', 'active'),
  ('VID-S-2024-0002', 'Rajiv Malhotra', '1982-09-25', 'Male', '9800000002', 'rajiv.malhotra@vidyanexus.com', 'Teacher', 'Mathematics', '2018-06-01', 'active');

-- ============================================================================
-- VERIFICATION
-- ============================================================================

SELECT 'Students' as table_name, COUNT(*) as count FROM students
UNION ALL
SELECT 'Staff', COUNT(*) FROM staff
UNION ALL
SELECT 'Fee Structures', COUNT(*) FROM fee_structures
UNION ALL
SELECT 'Academic Years', COUNT(*) FROM academic_years
UNION ALL
SELECT 'Holidays', COUNT(*) FROM holidays;

/*
  ============================================================================
  SETUP COMPLETE! ✅
  ============================================================================

  Expected Results:
  - Students: 3
  - Staff: 2
  - Fee Structures: 3
  - Academic Years: 1
  - Holidays: 3

  Your database is now ready to use with your Vidyanexus frontend!

  Next Steps:
  1. Make sure .env has correct Supabase credentials
  2. Run: npm run dev
  3. Try adding students, staff, invoices through the UI
  4. Everything should work as expected!

  ============================================================================
*/
