import fs from 'fs';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const XLSX = require('../web/node_modules/xlsx');

const TARGET_ORG = 'a0000000-0000-0000-0000-000000000001';
const TARGET_BRANCH = 'b0000000-0000-0000-0000-000000000001';
const TARGET_YEAR = '5996f83e-c871-429b-aa4a-43245117f483';
const INPUT_PATH = new URL('./students_fixed_upload_ready.xlsx', import.meta.url).pathname;
const OUTPUT_PATH = new URL('./students_fixed_seed_2026_27.sql', import.meta.url).pathname;

const workbook = XLSX.readFile(INPUT_PATH, { cellDates: true });
const worksheet = workbook.Sheets[workbook.SheetNames[0]];
const rows = XLSX.utils.sheet_to_json(worksheet, { defval: '', raw: false });

function normalize(value) {
  return String(value ?? '').trim();
}

function normalizePhone(phone) {
  const raw = normalize(phone);
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  if (raw.startsWith('+')) return raw;
  return raw;
}

function sqlValue(value) {
  if (value == null) return 'NULL';
  return `'${String(value).replace(/'/g, "''")}'`;
}

const values = rows.map((row) => {
  const primaryPhone =
    normalize(row['Primary Phone']) ||
    normalize(row['Father Phone']) ||
    normalize(row['Mother Phone']);

  const fields = [
    normalize(row['Admission Number']),
    normalize(row['Student Name']),
    Number.parseInt(normalize(row.Class), 10),
    normalize(row.Section).toUpperCase(),
    normalize(row.Gender),
    normalize(row['Father Name']),
    normalize(row['Mother Name']),
    normalizePhone(primaryPhone),
    null,
    null,
  ];

  return `(${fields.map(sqlValue).join(', ')})`;
});

const sql = `BEGIN;

INSERT INTO classes (organization_id, branch_id, academic_year_id, grade, section)
SELECT '${TARGET_ORG}'::uuid, '${TARGET_BRANCH}'::uuid, '${TARGET_YEAR}'::uuid, grade, 'C'
FROM generate_series(1, 10) AS grade
ON CONFLICT (branch_id, academic_year_id, grade, section) DO NOTHING;

CREATE TEMP TABLE tmp_student_import (
  admission_number text,
  name text,
  grade integer,
  section text,
  gender text,
  father_name text,
  mother_name text,
  parent_phone text,
  parent_email text,
  dob date
);

INSERT INTO tmp_student_import (
  admission_number,
  name,
  grade,
  section,
  gender,
  father_name,
  mother_name,
  parent_phone,
  parent_email,
  dob
)
VALUES
${values.join(',\n')};

INSERT INTO students (
  organization_id,
  branch_id,
  class_id,
  parent_id,
  name,
  dob,
  gender,
  admission_number,
  father_name,
  mother_name,
  parent_phone,
  parent_email,
  parent_highest_qualification,
  status
)
SELECT
  '${TARGET_ORG}'::uuid,
  '${TARGET_BRANCH}'::uuid,
  c.id,
  NULL,
  t.name,
  t.dob,
  t.gender,
  t.admission_number,
  t.father_name,
  t.mother_name,
  t.parent_phone,
  t.parent_email,
  '',
  'active'
FROM tmp_student_import t
JOIN classes c
  ON c.branch_id = '${TARGET_BRANCH}'::uuid
 AND c.academic_year_id = '${TARGET_YEAR}'::uuid
 AND c.grade = t.grade
 AND c.section = t.section
ON CONFLICT (admission_number) DO UPDATE SET
  class_id = EXCLUDED.class_id,
  name = EXCLUDED.name,
  gender = EXCLUDED.gender,
  father_name = EXCLUDED.father_name,
  mother_name = EXCLUDED.mother_name,
  parent_phone = EXCLUDED.parent_phone,
  parent_email = EXCLUDED.parent_email,
  status = EXCLUDED.status;

SELECT c.academic_year_id, COUNT(*) AS student_count
FROM students s
JOIN classes c ON c.id = s.class_id
WHERE c.academic_year_id = '${TARGET_YEAR}'::uuid
GROUP BY c.academic_year_id;

COMMIT;
`;

fs.writeFileSync(OUTPUT_PATH, sql);
console.log(JSON.stringify({ rowCount: rows.length, output: OUTPUT_PATH }, null, 2));
