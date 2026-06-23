BEGIN;

CREATE TEMP TABLE tmp_class_mapping AS
SELECT
  old_class.id AS old_class_id,
  keep_class.id AS keep_class_id,
  old_class.grade,
  old_class.section
FROM public.classes AS old_class
JOIN public.classes AS keep_class
  ON keep_class.branch_id = old_class.branch_id
 AND keep_class.academic_year_id = '5996f83e-c871-429b-aa4a-43245117f483'
 AND keep_class.grade = old_class.grade
 AND keep_class.section = old_class.section
WHERE old_class.academic_year_id = 'aeaa25e3-e335-480e-95fd-83d791b0382d';

DO $$
DECLARE
  old_class_count integer;
  mapped_class_count integer;
BEGIN
  SELECT COUNT(*) INTO old_class_count
  FROM public.classes
  WHERE academic_year_id = 'aeaa25e3-e335-480e-95fd-83d791b0382d';

  SELECT COUNT(*) INTO mapped_class_count
  FROM tmp_class_mapping;

  IF old_class_count = 0 THEN
    RAISE EXCEPTION 'No classes found for duplicate academic year.';
  END IF;

  IF mapped_class_count <> old_class_count THEN
    RAISE EXCEPTION 'Class mapping incomplete: mapped % of % classes.', mapped_class_count, old_class_count;
  END IF;
END $$;

CREATE TEMP TABLE tmp_old_students AS
SELECT student.id
FROM public.students AS student
JOIN tmp_class_mapping AS mapping ON mapping.old_class_id = student.class_id;

CREATE TEMP TABLE tmp_old_class_subjects AS
SELECT class_subject.id
FROM public.class_subjects AS class_subject
JOIN tmp_class_mapping AS mapping ON mapping.old_class_id = class_subject.class_id;

UPDATE public.academic_years
SET is_active = CASE
  WHEN id = '5996f83e-c871-429b-aa4a-43245117f483' THEN TRUE
  ELSE FALSE
END
WHERE branch_id = '73fd9f59-4f6d-49be-ae5d-0ff4c0f2f512';

UPDATE public.students AS student
SET class_id = mapping.keep_class_id
FROM tmp_class_mapping AS mapping
WHERE student.class_id = mapping.old_class_id;

DELETE FROM public.student_language_selections
WHERE student_id IN (SELECT id FROM tmp_old_students)
OR class_subject_id IN (SELECT id FROM tmp_old_class_subjects);

DELETE FROM public.marks
WHERE student_id IN (SELECT id FROM tmp_old_students)
OR class_subject_id IN (SELECT id FROM tmp_old_class_subjects);

DELETE FROM public.notifications
WHERE class_id IN (SELECT old_class_id FROM tmp_class_mapping)
OR student_id IN (SELECT id FROM tmp_old_students);

DELETE FROM public.period_attendance
WHERE class_id IN (SELECT old_class_id FROM tmp_class_mapping)
OR student_id IN (SELECT id FROM tmp_old_students);

DELETE FROM public.attendance
WHERE class_id IN (SELECT old_class_id FROM tmp_class_mapping)
OR student_id IN (SELECT id FROM tmp_old_students);

DELETE FROM public.class_window_entries
WHERE class_id IN (SELECT old_class_id FROM tmp_class_mapping);

DELETE FROM public.timetable
WHERE class_id IN (SELECT old_class_id FROM tmp_class_mapping);

DELETE FROM public.assignments
WHERE class_id IN (SELECT old_class_id FROM tmp_class_mapping);

DELETE FROM public.leave_requests
WHERE class_id IN (SELECT old_class_id FROM tmp_class_mapping)
OR student_id IN (SELECT id FROM tmp_old_students);

DELETE FROM public.teacher_subjects
WHERE class_id IN (SELECT old_class_id FROM tmp_class_mapping);

DELETE FROM public.teacher_class_assignments
WHERE class_id IN (SELECT old_class_id FROM tmp_class_mapping);

DELETE FROM public.class_subjects
WHERE class_id IN (SELECT old_class_id FROM tmp_class_mapping);

DELETE FROM public.school_syllabus_config
WHERE academic_year_id = 'aeaa25e3-e335-480e-95fd-83d791b0382d';

DELETE FROM public.classes
WHERE id IN (SELECT old_class_id FROM tmp_class_mapping);

DELETE FROM public.academic_years
WHERE id = 'aeaa25e3-e335-480e-95fd-83d791b0382d';

COMMIT;

SELECT id, name, is_active
FROM public.academic_years
WHERE branch_id = '73fd9f59-4f6d-49be-ae5d-0ff4c0f2f512'
ORDER BY id;
