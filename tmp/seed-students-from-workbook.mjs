import { createRequire } from 'module';
import { initializeApp } from '../web/node_modules/firebase/app/dist/index.mjs';
import { getAuth, signInWithEmailAndPassword } from '../web/node_modules/firebase/auth/dist/index.mjs';
import { getDataConnect } from '../web/node_modules/firebase/data-connect/dist/index.mjs';
import {
  createStudent,
} from '../web/src/dataconnect-sdk/esm/index.esm.js';

const require = createRequire(import.meta.url);
const XLSX = require('../web/node_modules/xlsx');

const firebaseConfig = {
  apiKey: 'AIzaSyCgjBAc64fLudN3J7FYoHWcX6CpNZkpJjQ',
  authDomain: 'vidya-nexus-dev.firebaseapp.com',
  projectId: 'vidya-nexus-dev',
  storageBucket: 'vidya-nexus-dev.firebasestorage.app',
  messagingSenderId: '377806308853',
  appId: '1:377806308853:web:af41e34187900f741d0cbc',
};

const ORGANIZATION_ID = 'a0000000-0000-0000-0000-000000000001';
const BRANCH_ID = 'b0000000-0000-0000-0000-000000000001';
const TARGET_YEAR_ID = '5996f83e-c871-429b-aa4a-43245117f483';
const ADMIN_EMAIL = 'admin@vidyanexus.com';
const ADMIN_PASSWORD = 'VidyaNexus@2025';
const INPUT_PATH = new URL('./students_fixed_upload_ready.xlsx', import.meta.url).pathname;
const CLASS_ID_BY_KEY = {
  '1-A': 'd923a17b-3678-478c-8921-1942222775b6',
  '1-B': '6ac38f23-513c-474c-8e66-8525ead68cd1',
  '1-C': 'df23109d-504a-4512-bd0e-118a6b0b1d58',
  '2-A': 'd19c99fa-dcff-4538-8fae-00e42d516cf3',
  '2-B': '1463a5ce-0788-4050-9119-b02a3b1a991b',
  '2-C': '617262f8-bc3b-4932-80ac-b1e97775eeea',
  '3-A': 'f4ba26d5-1511-478b-a318-b2454cecb56b',
  '3-B': '05c541bd-c135-4699-b452-cbda2ba290ce',
  '3-C': 'b2c5d57c-b9a0-47d4-ac1d-3e627a08e117',
  '4-A': '79b9f10a-26ad-41a3-b37a-a26139fe17e7',
  '4-B': 'f8e536b1-e8d7-451c-9cee-024ba036c12a',
  '4-C': '3ec97409-870d-46be-9bfc-d6cadb30ba40',
  '5-A': '2f8c1b68-3d97-4d17-8cc4-0c798fb74b85',
  '5-B': '35e0a342-9675-4f7d-9d5a-7279a80110d9',
  '5-C': 'dbd856c5-c981-4aca-94fd-6329a29c2160',
  '6-A': '0a58ea8f-745b-429c-b2a9-f2ab0435e11a',
  '6-B': 'b040f517-f725-4a13-ac17-fbe89c49763e',
  '6-C': '79ad2fcf-9c77-4691-9a69-f97990e0f4de',
  '7-A': '9f209213-d5d5-4f53-a0e5-a53a6c4d3ec5',
  '7-B': '964bc274-7a14-49ca-ac0c-4022cf51cce2',
  '7-C': '1104d01c-6d91-4ef1-9a86-b2fb3b691270',
  '8-A': '79e51fc5-2e97-4b73-887f-792573a20394',
  '8-B': 'aa6576f6-172a-4bdb-ad55-02c60850e5f6',
  '8-C': '1b6763bb-b234-43cb-b9fe-ba320231efcf',
  '9-A': 'dd4df017-8dba-4628-9832-03f2101a2bf2',
  '9-B': 'a8ed3895-57cd-4884-bb51-55b55d75d794',
  '9-C': 'd65e8a9b-321f-4e75-8cdb-e58a484e72a1',
  '10-A': 'cf2325cd-da3b-425c-ba7a-92a404fba592',
  '10-B': '70244878-eb86-4708-9def-1bd4c39d3df3',
  '10-C': '852f62c0-f724-4462-840a-017686fa6928',
};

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

function getRowKey(grade, section) {
  return `${grade}-${section.toUpperCase()}`;
}

async function main() {
  const workbook = XLSX.readFile(INPUT_PATH, { cellDates: true });
  const worksheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(worksheet, { defval: '', raw: false });

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  await signInWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD);
  const dc = getDataConnect(app, {
    connector: 'schoolerp',
    location: 'us-east4',
    service: 'vidya-nexus-dev-2-service',
  });

  const classMap = new Map(Object.entries(CLASS_ID_BY_KEY));

  let created = 0;
  let skipped = 0;
  let failed = 0;

  for (const [index, row] of rows.entries()) {
    const rowNumber = index + 2;
    const grade = Number.parseInt(normalize(row.Class), 10);
    const section = normalize(row.Section).toUpperCase();
    const classId = classMap.get(getRowKey(grade, section));

    if (!classId) {
      failed += 1;
      console.error(`Row ${rowNumber}: missing class ${grade}-${section}`);
      continue;
    }

    const payload = {
      organizationId: ORGANIZATION_ID,
      branchId: BRANCH_ID,
      classId,
      name: normalize(row['Student Name']),
      dob: null,
      gender: normalize(row.Gender),
      admissionNumber: normalize(row['Admission Number']),
      fatherName: normalize(row['Father Name']),
      motherName: normalize(row['Mother Name']),
      parentPhone: normalizePhone(
        normalize(row['Primary Phone']) ||
          normalize(row['Father Phone']) ||
          normalize(row['Mother Phone']),
      ),
      parentEmail: null,
      aadhaarNumber: null,
      transferCertificateId: null,
      previousSchool: null,
      parentHighestQualification: '',
    };

    try {
      await createStudent(dc, payload);
      created += 1;
      if (created % 50 === 0) {
        console.log(`Created ${created} students so far`);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (
        message.includes('duplicate key value') ||
        message.includes('ALREADY_EXISTS') ||
        message.includes('admission_number') ||
        message.includes('admissionNumber_uidx') ||
        message.includes('already exists')
      ) {
        skipped += 1;
        continue;
      }

      failed += 1;
      console.error(`Row ${rowNumber} failed: ${message}`);
    }
  }

  console.log(JSON.stringify({ created, skipped, failed, total: rows.length }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
