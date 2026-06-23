/*
  VIDYANEXUS - Complete Setup
  
  Login Credentials:
  - Admin: admin / vidya@123
  - Staff: ST101 / 101@vidya
*/

-- Drop existing
DROP TABLE IF EXISTS promotions CASCADE;
DROP TABLE IF EXISTS activity_logs CASCADE;
DROP TABLE IF EXISTS attendance CASCADE;
DROP TABLE IF EXISTS timetable_slots CASCADE;
DROP TABLE IF EXISTS holidays CASCADE;
DROP TABLE IF EXISTS academic_years CASCADE;
DROP TABLE IF EXISTS fee_structures CASCADE;
DROP TABLE IF EXISTS payments CASCADE;
DROP TABLE IF EXISTS invoice_items CASCADE;
DROP TABLE IF EXISTS invoices CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS students CASCADE;
DROP TABLE IF EXISTS staff CASCADE;

-- Create staff first
CREATE TABLE staff (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  staff_id TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  dob DATE NOT NULL,
  gender TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  contact_email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL,
  department TEXT,
  designation TEXT,
  joining_date DATE NOT NULL,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Users table
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  user_type TEXT NOT NULL CHECK (user_type IN ('admin', 'staff', 'parent')),
  staff_id UUID REFERENCES staff(id),
  status TEXT DEFAULT 'active',
  last_login TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Students table
CREATE TABLE students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  dob DATE NOT NULL,
  gender TEXT NOT NULL,
  blood_group TEXT,
  category TEXT,
  "class" TEXT NOT NULL,
  section TEXT,
  roll_no TEXT,
  admission_date DATE DEFAULT CURRENT_DATE,
  admission_type TEXT,
  parent_name TEXT NOT NULL,
  parent_phone TEXT NOT NULL,
  parent_email TEXT,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  emergency_contact_relation TEXT,
  address_line1 TEXT,
  city TEXT,
  state TEXT,
  pincode TEXT,
  photo_consent BOOLEAN DEFAULT false,
  data_consent BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Other tables
CREATE TABLE invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  invoice_no TEXT UNIQUE NOT NULL,
  recipient_type TEXT NOT NULL,
  recipient_id UUID NOT NULL,
  recipient_name TEXT NOT NULL,
  total_amount NUMERIC(10, 2) NOT NULL,
  paid_amount NUMERIC(10, 2) DEFAULT 0,
  due_date DATE NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE fee_structures (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category TEXT NOT NULL,
  amount NUMERIC(10, 2) NOT NULL,
  type TEXT NOT NULL,
  academic_year TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE academic_years (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  year TEXT UNIQUE NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Policies (Allow all for now)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public_access" ON users FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "public_access" ON students FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "public_access" ON staff FOR ALL TO anon USING (true) WITH CHECK (true);

-- Sample data
INSERT INTO staff (staff_id, full_name, dob, gender, contact_phone, contact_email, role, department, joining_date)
VALUES ('ST101', 'Dr. Anjali Verma', '1985-04-12', 'Female', '9800000001', 'anjali.verma@vidyanexus.com', 'Teacher', 'Science', '2020-06-01');

-- Create admin and staff logins
INSERT INTO users (username, password_hash, user_type, status)
VALUES ('admin', crypt('vidya@123', gen_salt('bf')), 'admin', 'active');

INSERT INTO users (username, password_hash, user_type, staff_id, status)
VALUES ('ST101', crypt('101@vidya', gen_salt('bf')), 'staff', (SELECT id FROM staff WHERE staff_id = 'ST101'), 'active');

-- Login function
CREATE OR REPLACE FUNCTION verify_login(p_username TEXT, p_password TEXT)
RETURNS TABLE (
  user_id UUID,
  username TEXT,
  user_type TEXT,
  full_name TEXT,
  status TEXT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    u.id,
    u.username,
    u.user_type,
    COALESCE(s.full_name, 'Administrator') as full_name,
    u.status
  FROM users u
  LEFT JOIN staff s ON u.staff_id = s.id
  WHERE u.username = p_username
    AND u.password_hash = crypt(p_password, u.password_hash)
    AND u.status = 'active';
    
  UPDATE users SET last_login = NOW() WHERE users.username = p_username;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Reset password function
CREATE OR REPLACE FUNCTION reset_password(p_username TEXT, p_new_password TEXT)
RETURNS BOOLEAN AS $$
BEGIN
  UPDATE users
  SET password_hash = crypt(p_new_password, gen_salt('bf'))
  WHERE username = p_username;
  RETURN FOUND;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create staff login function
CREATE OR REPLACE FUNCTION create_staff_login(p_staff_id UUID, p_username TEXT, p_password TEXT)
RETURNS UUID AS $$
DECLARE
  v_user_id UUID;
BEGIN
  INSERT INTO users (username, password_hash, user_type, staff_id, status)
  VALUES (p_username, crypt(p_password, gen_salt('bf')), 'staff', p_staff_id, 'active')
  RETURNING id INTO v_user_id;
  RETURN v_user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
