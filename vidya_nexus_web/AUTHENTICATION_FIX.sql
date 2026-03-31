-- ============================================================================
-- VIDYANEXUS - AUTHENTICATION SETUP FIX
-- ============================================================================
-- This script adds the missing authentication system to your database
-- Run this in Supabase SQL Editor after running NEW_SIMPLE_DATABASE_SETUP.sql

-- ============================================================================
-- STEP 1: CREATE USERS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  user_type TEXT NOT NULL CHECK (user_type IN ('admin', 'staff', 'parent')),
  staff_id UUID REFERENCES staff(id),
  student_id UUID REFERENCES students(id),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'locked')),
  must_change_password BOOLEAN DEFAULT false,
  failed_attempts INTEGER DEFAULT 0,
  locked_until TIMESTAMP WITH TIME ZONE,
  last_login TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- STEP 2: CREATE VERIFY_LOGIN FUNCTION
-- ============================================================================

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

-- ============================================================================
-- STEP 3: CREATE RESET PASSWORD FUNCTION
-- ============================================================================

CREATE OR REPLACE FUNCTION reset_password(p_username TEXT, p_new_password TEXT)
RETURNS BOOLEAN AS $$
BEGIN
  UPDATE users
  SET password_hash = crypt(p_new_password, gen_salt('bf'))
  WHERE username = p_username;
  RETURN FOUND;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================================
-- STEP 4: CREATE STAFF LOGIN FUNCTION
-- ============================================================================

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

-- ============================================================================
-- STEP 5: ENABLE RLS ON USERS TABLE
-- ============================================================================

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Allow all authenticated users (for development)
CREATE POLICY "Allow all authenticated" ON users FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Allow anonymous access for login function
CREATE POLICY "Allow anonymous login" ON users FOR SELECT TO anon USING (true);

-- ============================================================================
-- STEP 6: INSERT ADMIN AND STAFF LOGINS
-- ============================================================================

-- Create admin login
INSERT INTO users (username, password_hash, user_type, status)
VALUES ('admin', crypt('vidya@123', gen_salt('bf')), 'admin', 'active')
ON CONFLICT (username) DO NOTHING;

-- Create staff login for existing staff
INSERT INTO users (username, password_hash, user_type, staff_id, status)
SELECT 
  'ST101', 
  crypt('101@vidya', gen_salt('bf')), 
  'staff', 
  s.id, 
  'active'
FROM staff s 
WHERE s.staff_id = 'VID-S-2024-0001'
ON CONFLICT (username) DO NOTHING;

-- ============================================================================
-- STEP 7: VERIFICATION
-- ============================================================================

SELECT 'Users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'Admin Users', COUNT(*) FROM users WHERE user_type = 'admin'
UNION ALL
SELECT 'Staff Users', COUNT(*) FROM users WHERE user_type = 'staff';

-- Test the verify_login function
SELECT 'Testing verify_login function...' as status;
SELECT * FROM verify_login('admin', 'vidya@123');

/*
  ============================================================================
  AUTHENTICATION SETUP COMPLETE! ✅
  ============================================================================

  Expected Results:
  - Users: 2 (1 admin + 1 staff)
  - Admin Users: 1
  - Staff Users: 1
  - verify_login test should return admin user data

  Login Credentials:
  - Admin: admin / vidya@123
  - Staff: ST101 / 101@vidya
*/
