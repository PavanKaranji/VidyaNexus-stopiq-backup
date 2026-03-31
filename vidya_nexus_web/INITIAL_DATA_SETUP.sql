/*
  ============================================================================
  VIDYANEXUS - INITIAL DATA SETUP
  ============================================================================

  This script creates the minimum data needed to start using Vidyanexus:
  - 1 Demo Organization
  - 1 Branch (Main Campus)
  - 1 Active Academic Year (2024-2025)
  - 10 Grades (1 through 10)
  - 30 Classes (10 grades x 3 sections each: A, B, C)
  - Sample Fee Categories and Fee Items
  - 1 Admin Role

  Run this AFTER your database schema is set up.

  ============================================================================
*/

-- ============================================================================
-- STEP 1: CREATE ORGANIZATION
-- ============================================================================

INSERT INTO organizations (name, code) VALUES
  ('Demo School', 'DEMO')
ON CONFLICT (code) DO NOTHING;

-- ============================================================================
-- STEP 2: CREATE BRANCH
-- ============================================================================

INSERT INTO branches (org_id, name, code, city, state, country, timezone, is_active)
SELECT
  o.id,
  'Main Campus',
  'MAIN',
  'Mumbai',
  'Maharashtra',
  'India',
  'Asia/Kolkata',
  true
FROM organizations o
WHERE o.code = 'DEMO'
ON CONFLICT DO NOTHING;

-- ============================================================================
-- STEP 3: CREATE ACADEMIC YEAR
-- ============================================================================

INSERT INTO academic_years (org_id, branch_id, label, starts_on, ends_on, is_active)
SELECT
  o.id,
  b.id,
  '2024-2025',
  '2024-06-01',
  '2025-05-31',
  true
FROM organizations o
CROSS JOIN branches b
WHERE o.code = 'DEMO' AND b.code = 'MAIN'
ON CONFLICT DO NOTHING;

-- ============================================================================
-- STEP 4: CREATE GRADES
-- ============================================================================

INSERT INTO grades (org_id, name, display_order)
SELECT
  o.id,
  grade_name,
  grade_order
FROM organizations o
CROSS JOIN (
  VALUES
    ('1', 1),
    ('2', 2),
    ('3', 3),
    ('4', 4),
    ('5', 5),
    ('6', 6),
    ('7', 7),
    ('8', 8),
    ('9', 9),
    ('10', 10)
) AS grades(grade_name, grade_order)
WHERE o.code = 'DEMO'
ON CONFLICT DO NOTHING;

-- ============================================================================
-- STEP 5: CREATE CLASSES (Grade + Section combinations)
-- ============================================================================

INSERT INTO classes (org_id, branch_id, academic_year_id, grade_id, section)
SELECT
  o.id,
  b.id,
  ay.id,
  g.id,
  sections.section
FROM organizations o
CROSS JOIN branches b
CROSS JOIN academic_years ay
CROSS JOIN grades g
CROSS JOIN (VALUES ('A'), ('B'), ('C')) AS sections(section)
WHERE
  o.code = 'DEMO'
  AND b.code = 'MAIN'
  AND ay.label = '2024-2025'
ON CONFLICT DO NOTHING;

-- ============================================================================
-- STEP 6: CREATE FEE CATEGORIES
-- ============================================================================

INSERT INTO fee_categories (org_id, name, kind)
SELECT
  o.id,
  category_name,
  category_kind::text
FROM organizations o
CROSS JOIN (
  VALUES
    ('Tuition Fee', 'academic'),
    ('Admission Fee', 'academic'),
    ('Examination Fee', 'academic'),
    ('Library Fee', 'academic'),
    ('Laboratory Fee', 'academic'),
    ('Sports Fee', 'non_academic'),
    ('Transport Fee', 'non_academic'),
    ('Uniform Fee', 'non_academic'),
    ('Annual Day Fee', 'non_academic')
) AS categories(category_name, category_kind)
WHERE o.code = 'DEMO'
ON CONFLICT DO NOTHING;

-- ============================================================================
-- STEP 7: CREATE SAMPLE FEE ITEMS (for Grade 1, Section A)
-- ============================================================================

WITH target_class AS (
  SELECT c.id as class_id, c.org_id, c.branch_id, ay.id as academic_year_id, g.id as grade_id
  FROM classes c
  JOIN grades g ON c.grade_id = g.id
  JOIN academic_years ay ON c.academic_year_id = ay.id
  JOIN branches b ON c.branch_id = b.id
  JOIN organizations o ON c.org_id = o.id
  WHERE o.code = 'DEMO'
    AND b.code = 'MAIN'
    AND ay.label = '2024-2025'
    AND g.name = '1'
    AND c.section = 'A'
  LIMIT 1
)
INSERT INTO fee_items (org_id, branch_id, academic_year_id, category_id, name, amount, due_date, grade_id, class_id)
SELECT
  tc.org_id,
  tc.branch_id,
  tc.academic_year_id,
  fc.id,
  fi.fee_name,
  fi.fee_amount,
  fi.fee_due_date,
  tc.grade_id,
  tc.class_id
FROM target_class tc
CROSS JOIN (
  VALUES
    ('Tuition Fee', 'Tuition Fee - Term 1', 15000, '2024-07-15'),
    ('Tuition Fee', 'Tuition Fee - Term 2', 15000, '2024-10-15'),
    ('Tuition Fee', 'Tuition Fee - Term 3', 15000, '2025-01-15'),
    ('Admission Fee', 'Admission Fee (One-time)', 5000, '2024-06-30'),
    ('Examination Fee', 'Examination Fee', 2000, '2024-09-30'),
    ('Library Fee', 'Library Fee', 1000, '2024-07-15'),
    ('Laboratory Fee', 'Laboratory Fee', 1500, '2024-07-15'),
    ('Sports Fee', 'Sports Fee', 1000, '2024-08-15'),
    ('Transport Fee', 'Transport Fee - Annual', 12000, '2024-07-15')
) AS fi(category_name, fee_name, fee_amount, fee_due_date)
JOIN fee_categories fc ON fc.name = fi.category_name AND fc.org_id = tc.org_id
ON CONFLICT DO NOTHING;

-- ============================================================================
-- STEP 8: CREATE ROLES
-- ============================================================================

INSERT INTO roles (name, description) VALUES
  ('admin', 'Full system administrator with all permissions'),
  ('principal', 'School principal with management access'),
  ('teacher', 'Teaching staff with limited access'),
  ('accountant', 'Finance and fee management access'),
  ('parent', 'Parent with student information access')
ON CONFLICT (name) DO NOTHING;

-- ============================================================================
-- STEP 9: CREATE SUBJECTS (Optional)
-- ============================================================================

INSERT INTO subjects (org_id, name, code)
SELECT
  o.id,
  subject_name,
  subject_code
FROM organizations o
CROSS JOIN (
  VALUES
    ('English', 'ENG'),
    ('Mathematics', 'MATH'),
    ('Science', 'SCI'),
    ('Social Studies', 'SS'),
    ('Hindi', 'HIN'),
    ('Computer Science', 'CS'),
    ('Physical Education', 'PE'),
    ('Art', 'ART'),
    ('Music', 'MUS')
) AS subjects(subject_name, subject_code)
WHERE o.code = 'DEMO'
ON CONFLICT DO NOTHING;

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================

-- Run these to verify the data was created:

-- Check organizations
SELECT 'Organizations' as table_name, COUNT(*) as count FROM organizations;

-- Check branches
SELECT 'Branches' as table_name, COUNT(*) as count FROM branches;

-- Check academic years
SELECT 'Academic Years' as table_name, COUNT(*) as count FROM academic_years;

-- Check grades
SELECT 'Grades' as table_name, COUNT(*) as count FROM grades;

-- Check classes
SELECT 'Classes' as table_name, COUNT(*) as count FROM classes;

-- Check fee categories
SELECT 'Fee Categories' as table_name, COUNT(*) as count FROM fee_categories;

-- Check fee items
SELECT 'Fee Items' as table_name, COUNT(*) as count FROM fee_items;

-- Check roles
SELECT 'Roles' as table_name, COUNT(*) as count FROM roles;

-- Check subjects
SELECT 'Subjects' as table_name, COUNT(*) as count FROM subjects;

/*
  ============================================================================
  EXPECTED RESULTS:
  ============================================================================

  Organizations:      1
  Branches:           1
  Academic Years:     1
  Grades:            10
  Classes:           30 (10 grades x 3 sections)
  Fee Categories:     9
  Fee Items:          9 (for one class only - Grade 1, Section A)
  Roles:              5
  Subjects:           9

  ============================================================================
*/
