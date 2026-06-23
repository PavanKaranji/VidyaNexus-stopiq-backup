-- MVP stabilization seed data for Vidya Nexus.
-- Uses existing Data Connect tables only. No schema changes, no Cloud Functions.
-- Run with:
-- firebase dataconnect:sql:shell --project vidya-nexus-dev --service vidya-nexus-dev-2-service < scripts/seed-mvp-school-data.sql

BEGIN;

CREATE EXTENSION IF NOT EXISTS pgcrypto;

WITH org AS (
  INSERT INTO public.organizations (id, name, created_at)
  VALUES ('a0000000-0000-0000-0000-000000000001', 'Vidya Nexus MVP School', now())
  ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name
  RETURNING id
),
branch AS (
  INSERT INTO public.branches (id, organization_id, name, address)
  VALUES (
    'b0000000-0000-0000-0000-000000000001',
    'a0000000-0000-0000-0000-000000000001',
    'Main Campus',
    'Bannerghatta Road, Bengaluru, Karnataka'
  )
  ON CONFLICT (id) DO UPDATE
  SET name = EXCLUDED.name, address = EXCLUDED.address
  RETURNING id, organization_id
),
principal AS (
  INSERT INTO public.users (id, firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at)
  VALUES (
    'c0000000-0000-0000-0000-000000000002',
    'mvp-principal-suresh-menon',
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000001',
    'Dr. Suresh Menon',
    'principal@vidyanexus.com',
    'principal',
    true,
    now()
  )
  ON CONFLICT (firebase_uid) DO UPDATE
  SET name = EXCLUDED.name, email = EXCLUDED.email, role = EXCLUDED.role, is_active = true
  RETURNING id
),
accountant AS (
  INSERT INTO public.users (firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at)
  VALUES (
    'mvp-accountant-meera-iyer',
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000001',
    'Meera Iyer',
    'accounts@vidyanexus.com',
    'accountant',
    true,
    now()
  )
  ON CONFLICT (firebase_uid) DO UPDATE
  SET name = EXCLUDED.name, email = EXCLUDED.email, role = EXCLUDED.role, is_active = true
  RETURNING id
),
academic_year AS (
  INSERT INTO public.academic_years (organization_id, branch_id, name, start_date, end_date, is_active, attendance_mode)
  VALUES (
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000001',
    '2026-2027',
    '2026-06-01',
    '2027-04-30',
    true,
    'per_period'
  )
  ON CONFLICT (branch_id, name) DO UPDATE
  SET start_date = EXCLUDED.start_date,
      end_date = EXCLUDED.end_date,
      is_active = true,
      attendance_mode = 'per_period'
  RETURNING id
),
deactivate_other_years AS (
  UPDATE public.academic_years
  SET is_active = false
  WHERE branch_id = 'b0000000-0000-0000-0000-000000000001'
  AND name <> '2026-2027'
  RETURNING id
),
teacher_seed(name, email, subject_group) AS (
  VALUES
    ('Asha Kulkarni','asha.kulkarni@vidyanexus.com','english'),
    ('Naveen Rao','naveen.rao@vidyanexus.com','english'),
    ('Farah Khan','farah.khan@vidyanexus.com','english'),
    ('Kavitha Hegde','kavitha.hegde@vidyanexus.com','kannada'),
    ('Raghavendra Bhat','raghavendra.bhat@vidyanexus.com','kannada'),
    ('Nandini Shetty','nandini.shetty@vidyanexus.com','kannada'),
    ('Pooja Sharma','pooja.sharma@vidyanexus.com','hindi'),
    ('Anil Tiwari','anil.tiwari@vidyanexus.com','hindi'),
    ('Veda Srinivas','veda.srinivas@vidyanexus.com','sanskrit'),
    ('Sanjay Nair','sanjay.nair@vidyanexus.com','mathematics'),
    ('Ritika Joshi','ritika.joshi@vidyanexus.com','mathematics'),
    ('Manoj Patil','manoj.patil@vidyanexus.com','mathematics'),
    ('Leela Thomas','leela.thomas@vidyanexus.com','science'),
    ('Prakash Murthy','prakash.murthy@vidyanexus.com','science'),
    ('Zoya Siddiqui','zoya.siddiqui@vidyanexus.com','science'),
    ('Harish Gowda','harish.gowda@vidyanexus.com','social'),
    ('Smita Deshpande','smita.deshpande@vidyanexus.com','social'),
    ('Joseph Dsouza','joseph.dsouza@vidyanexus.com','social'),
    ('Renu Varma','renu.varma@vidyanexus.com','gk'),
    ('Deepa Krishnan','deepa.krishnan@vidyanexus.com','gk'),
    ('Maya Fernandes','maya.fernandes@vidyanexus.com','art'),
    ('Arun Prasad','arun.prasad@vidyanexus.com','art'),
    ('Neha Kapoor','neha.kapoor@vidyanexus.com','music'),
    ('Vishal Shetty','vishal.shetty@vidyanexus.com','music'),
    ('Kiran Kumar','kiran.kumar@vidyanexus.com','sports'),
    ('Reshma Dutta','reshma.dutta@vidyanexus.com','sports'),
    ('Imran Baig','imran.baig@vidyanexus.com','computer'),
    ('Sunil Chandra','sunil.chandra@vidyanexus.com','computer'),
    ('Latha Menon','latha.menon@vidyanexus.com','primary'),
    ('Girish Pai','girish.pai@vidyanexus.com','primary'),
    ('Charu Jain','charu.jain@vidyanexus.com','primary'),
    ('Bharath Reddy','bharath.reddy@vidyanexus.com','primary')
),
teachers AS (
  INSERT INTO public.users (firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at)
  SELECT
    'mvp-teacher-' || regexp_replace(lower(email), '[^a-z0-9]+', '-', 'g'),
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000001',
    name,
    email,
    'teacher',
    true,
    now()
  FROM teacher_seed
  ON CONFLICT (firebase_uid) DO UPDATE
  SET name = EXCLUDED.name, email = EXCLUDED.email, role = 'teacher', is_active = true
  RETURNING id, name, email
),
staff_rows AS (
  INSERT INTO public.staff (organization_id, branch_id, user_id, designation, is_class_teacher)
  SELECT
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000001',
    id,
    'Teacher',
    true
  FROM teachers
  ON CONFLICT (user_id) DO UPDATE
  SET designation = EXCLUDED.designation, is_class_teacher = true
  RETURNING id
),
principal_staff AS (
  INSERT INTO public.staff (organization_id, branch_id, user_id, designation, is_class_teacher)
  SELECT 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', id, 'Principal', false
  FROM principal
  ON CONFLICT (user_id) DO UPDATE SET designation = 'Principal', is_class_teacher = false
  RETURNING id
),
classes AS (
  INSERT INTO public.classes (organization_id, branch_id, academic_year_id, grade, section, class_teacher_id)
  SELECT
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000001',
    (SELECT id FROM academic_year),
    grade,
    'A',
    (
      SELECT id
      FROM teachers
      ORDER BY id
      OFFSET (grade - 1)
      LIMIT 1
    )
  FROM generate_series(1, 10) AS grade
  ON CONFLICT (branch_id, academic_year_id, grade, section) DO UPDATE
  SET class_teacher_id = EXCLUDED.class_teacher_id
  RETURNING id, grade, section, class_teacher_id
),
subject_seed(subject_name) AS (
  VALUES
    ('English'),
    ('Kannada'),
    ('Hindi'),
    ('Sanskrit'),
    ('Mathematics'),
    ('Science'),
    ('Social Science'),
    ('Art'),
    ('Music'),
    ('Sports'),
    ('General Knowledge'),
    ('Computer Science')
),
class_subjects AS (
  INSERT INTO public.class_subjects (organization_id, branch_id, class_id, subject_name, teacher_id, is_active)
  SELECT
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000001',
    classes.id,
    subject_seed.subject_name,
    (
      SELECT teachers.id
      FROM teachers
      JOIN teacher_seed ON teacher_seed.email = teachers.email
      WHERE teacher_seed.subject_group = CASE
        WHEN lower(subject_seed.subject_name) LIKE '%math%' THEN 'mathematics'
        WHEN lower(subject_seed.subject_name) LIKE '%science%' AND lower(subject_seed.subject_name) NOT LIKE '%social%' THEN 'science'
        WHEN lower(subject_seed.subject_name) LIKE '%social%' THEN 'social'
        WHEN lower(subject_seed.subject_name) LIKE '%english%' THEN 'english'
        WHEN lower(subject_seed.subject_name) LIKE '%kannada%' THEN 'kannada'
        WHEN lower(subject_seed.subject_name) LIKE '%hindi%' THEN 'hindi'
        WHEN lower(subject_seed.subject_name) LIKE '%sanskrit%' THEN 'sanskrit'
        WHEN lower(subject_seed.subject_name) LIKE '%art%' THEN 'art'
        WHEN lower(subject_seed.subject_name) LIKE '%music%' THEN 'music'
        WHEN lower(subject_seed.subject_name) LIKE '%sport%' THEN 'sports'
        WHEN lower(subject_seed.subject_name) LIKE '%knowledge%' THEN 'gk'
        ELSE 'computer'
      END
      ORDER BY teachers.id
      LIMIT 1
    ),
    true
  FROM classes
  CROSS JOIN subject_seed
  WHERE classes.grade >= 6 OR subject_seed.subject_name <> 'Sanskrit'
  ON CONFLICT (class_id, subject_name) DO UPDATE
  SET teacher_id = EXCLUDED.teacher_id, is_active = true
  RETURNING id, class_id, subject_name, teacher_id
),
teacher_subject_rows AS (
  INSERT INTO public.teacher_subjects (organization_id, branch_id, teacher_id, class_id, class_subject_id, subject_name)
  SELECT
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000001',
    class_subjects.teacher_id,
    class_subjects.class_id,
    class_subjects.id,
    class_subjects.subject_name
  FROM class_subjects
  WHERE class_subjects.teacher_id IS NOT NULL
  ON CONFLICT (teacher_id, class_subject_id) DO NOTHING
  RETURNING id
),
students_seed(grade, slot, name, gender) AS (
  VALUES
    (1,1,'Aarav Gubbi','male'),(1,2,'Ananya Shetty','female'),(1,3,'Vivaan Rao','male'),
    (2,1,'Ishaan Kulkarni','male'),(2,2,'Meera Nair','female'),(2,3,'Diya Hegde','female'),
    (3,1,'Kabir Menon','male'),(3,2,'Saanvi Iyer','female'),(3,3,'Reyansh Patil','male'),
    (4,1,'Advik Reddy','male'),(4,2,'Anika Rao','female'),(4,3,'Tara Bhat','female'),
    (5,1,'Rohan Dsouza','male'),(5,2,'Aadhya Shenoy','female'),(5,3,'Vihaan Gowda','male'),
    (6,1,'Arjun Nair','male'),(6,2,'Sara Khan','female'),(6,3,'Nikhil Prasad','male'),
    (7,1,'Riya Thomas','female'),(7,2,'Dev Mehta','male'),(7,3,'Kavya Murthy','female'),
    (8,1,'Neel Rao','male'),(8,2,'Aisha Siddiqui','female'),(8,3,'Karthik Shetty','male'),
    (9,1,'Mihir Joshi','male'),(9,2,'Ira Deshpande','female'),(9,3,'Tanvi Krishnan','female'),
    (10,1,'Siddharth Pai','male'),(10,2,'Nisha Kapoor','female'),(10,3,'Yash Chandra','male')
),
students AS (
  INSERT INTO public.students (
    organization_id,
    branch_id,
    class_id,
    name,
    gender,
    admission_number,
    father_name,
    mother_name,
    parent_phone,
    parent_email,
    parent_highest_qualification,
    dob,
    status
  )
  SELECT
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000001',
    classes.id,
    students_seed.name,
    students_seed.gender,
    'VN-2026-' || lpad(students_seed.grade::text, 2, '0') || lpad(students_seed.slot::text, 3, '0'),
    split_part(students_seed.name, ' ', 1) || ' Parent',
    'Mrs. ' || split_part(students_seed.name, ' ', 1),
    '+9198' || lpad((60000000 + students_seed.grade * 1000 + students_seed.slot)::text, 8, '0'),
    lower(replace(students_seed.name, ' ', '.')) || '.parent@vidyanexus.com',
    'Graduate',
    make_date(2026 - students_seed.grade - 5, 6, 10 + students_seed.slot),
    'active'
  FROM students_seed
  JOIN classes ON classes.grade = students_seed.grade
  ON CONFLICT (admission_number) DO UPDATE
  SET class_id = EXCLUDED.class_id,
      name = EXCLUDED.name,
      parent_phone = EXCLUDED.parent_phone,
      status = 'active'
  RETURNING id, class_id
),
grade_configs AS (
  INSERT INTO public.timetable (organization_id, branch_id, class_id, day_of_week, period_number, subject, teacher_id, topic)
  SELECT
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000001',
    classes.id,
    0,
    0,
    '__VN_TIMETABLE_CONFIG__',
    classes.class_teacher_id,
    jsonb_build_object(
      'academicYearId', (SELECT id::text FROM academic_year),
      'grade', classes.grade,
      'periodSlots', (
        SELECT jsonb_agg(jsonb_build_object(
          'periodNumber', period_number,
          'label', period_number::text || CASE WHEN period_number = 1 THEN 'st' WHEN period_number = 2 THEN 'nd' WHEN period_number = 3 THEN 'rd' ELSE 'th' END,
          'startTime', start_time,
          'endTime', end_time
        ) ORDER BY period_number)
        FROM (
          VALUES
            (1,'08:30','09:10'),(2,'09:10','09:50'),(3,'10:10','10:50'),(4,'10:50','11:30'),
            (5,'12:10','12:50'),(6,'12:50','13:30'),(7,'13:40','14:20'),(8,'14:20','15:00')
        ) AS slots(period_number, start_time, end_time)
        WHERE period_number <= CASE WHEN classes.grade <= 5 THEN 6 ELSE 8 END
      ),
      'dayPeriodCounts', jsonb_build_object('1', CASE WHEN classes.grade <= 5 THEN 6 ELSE 8 END, '2', CASE WHEN classes.grade <= 5 THEN 6 ELSE 8 END, '3', CASE WHEN classes.grade <= 5 THEN 6 ELSE 8 END, '4', CASE WHEN classes.grade <= 5 THEN 6 ELSE 8 END, '5', CASE WHEN classes.grade <= 5 THEN 6 ELSE 8 END, '6', CASE WHEN classes.grade <= 5 THEN 6 ELSE 8 END),
      'shortBreak', jsonb_build_object('enabled', true, 'label', 'Short Break', 'startTime', '09:50', 'endTime', '10:10', 'afterPeriodNumber', 2),
      'lunchBreak', jsonb_build_object('enabled', true, 'label', 'Lunch Break', 'startTime', '11:30', 'endTime', '12:10', 'afterPeriodNumber', 4)
    )::text
  FROM classes
  WHERE classes.section = 'A'
  ON CONFLICT (class_id, day_of_week, period_number) DO UPDATE
  SET subject = EXCLUDED.subject, teacher_id = EXCLUDED.teacher_id, topic = EXCLUDED.topic
  RETURNING id
),
sequence(period_number, lower_subject, upper_subject) AS (
  VALUES
    (1,'English','English'),
    (2,'Kannada','Kannada'),
    (3,'Mathematics','Hindi'),
    (4,'Science','Mathematics'),
    (5,'General Knowledge','Science'),
    (6,'Art','Social Science'),
    (7,'Music','General Knowledge'),
    (8,'Sports','Sports')
),
timetable_rows AS (
  INSERT INTO public.timetable (organization_id, branch_id, class_id, day_of_week, period_number, class_subject_id, subject, teacher_id, topic)
  SELECT
    'a0000000-0000-0000-0000-000000000001',
    'b0000000-0000-0000-0000-000000000001',
    classes.id,
    days.day,
    sequence.period_number,
    class_subjects.id,
    class_subjects.subject_name,
    class_subjects.teacher_id,
    'MVP generated'
  FROM classes
  CROSS JOIN generate_series(1, 6) AS days(day)
  JOIN sequence ON sequence.period_number <= CASE WHEN classes.grade <= 5 THEN 6 ELSE 8 END
  JOIN class_subjects
    ON class_subjects.class_id = classes.id
   AND class_subjects.subject_name = CASE WHEN classes.grade <= 5 THEN sequence.lower_subject ELSE sequence.upper_subject END
  ON CONFLICT (class_id, day_of_week, period_number) DO UPDATE
  SET class_subject_id = EXCLUDED.class_subject_id,
      subject = EXCLUDED.subject,
      teacher_id = EXCLUDED.teacher_id,
      topic = EXCLUDED.topic
  RETURNING id
)
SELECT
  (SELECT count(*) FROM teachers) AS teachers_seeded,
  (SELECT count(*) FROM classes) AS classes_seeded,
  (SELECT count(*) FROM students) AS students_seeded,
  (SELECT count(*) FROM class_subjects) AS class_subjects_seeded,
  (SELECT count(*) FROM timetable_rows) AS timetable_periods_seeded;

COMMIT;
.exit
