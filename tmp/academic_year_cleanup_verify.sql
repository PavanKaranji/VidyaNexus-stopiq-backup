SELECT id, name, is_active
FROM public.academic_years
WHERE branch_id = '73fd9f59-4f6d-49be-ae5d-0ff4c0f2f512'
ORDER BY id;

SELECT 'student_academic_records' AS table_name, COUNT(*) AS row_count
FROM public.student_academic_records
WHERE academic_year_id = 'aeaa25e3-e335-480e-95fd-83d791b0382d'
UNION ALL
SELECT 'academic_fee_entries' AS table_name, COUNT(*) AS row_count
FROM public.academic_fee_entries
WHERE academic_year_id = 'aeaa25e3-e335-480e-95fd-83d791b0382d'
UNION ALL
SELECT 'school_syllabus_config' AS table_name, COUNT(*) AS row_count
FROM public.school_syllabus_config
WHERE academic_year_id = 'aeaa25e3-e335-480e-95fd-83d791b0382d'
UNION ALL
SELECT 'classes' AS table_name, COUNT(*) AS row_count
FROM public.classes
WHERE academic_year_id = 'aeaa25e3-e335-480e-95fd-83d791b0382d';

.exit
