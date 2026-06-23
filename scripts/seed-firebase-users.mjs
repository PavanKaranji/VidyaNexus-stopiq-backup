/**
 * Firebase Auth Seed Script for Vidya Nexus
 *
 * Creates Firebase Auth users via the REST API (no Admin SDK needed).
 * Then creates seed records in Data Connect.
 *
 * Usage:
 *   node scripts/seed-firebase-users.mjs
 */

const API_KEY = 'AIzaSyCgjBAc64fLudN3J7FYoHWcX6CpNZkpJjQ'; // Web API key from Firebase Console
const PROJECT_ID = 'vidya-nexus-dev';
const DC_LOCATION = 'us-east4';
const DC_SERVICE = 'vidya-nexus-dev-2-service';
const DC_CONNECTOR = 'schoolerp';

const DEFAULT_PASSWORD = 'VidyaNexus@2025';

const SEED_USERS = [
  { email: 'admin@vidyanexus.com', displayName: 'Platform Admin', role: 'platform_admin' },
  { email: 'principal@vidyanexus.com', displayName: 'Dr. Suresh Menon', role: 'principal' },
  { email: 'accounts@vidyanexus.com', displayName: 'Meera Iyer', role: 'accountant' },
  { email: 'teacher1@vidyanexus.com', displayName: 'Priya Sharma', role: 'teacher' },
  { email: 'teacher2@vidyanexus.com', displayName: 'Rahul Verma', role: 'teacher' },
  { email: 'teacher3@vidyanexus.com', displayName: 'Anjali Desai', role: 'teacher' },
  { email: 'parent1@vidyanexus.com', displayName: 'Vikram Mehta', role: 'parent' },
  { email: 'parent2@vidyanexus.com', displayName: 'Sunita Reddy', role: 'parent' },
  { email: 'parent3@vidyanexus.com', displayName: 'Ramesh Kumar', role: 'parent' },
  { email: 'parent4@vidyanexus.com', displayName: 'Lakshmi Nair', role: 'parent' },
  { email: 'parent5@vidyanexus.com', displayName: 'Deepak Gupta', role: 'parent' },
];

// ─── Firebase Auth REST API ─────────────────────────────────────────────
async function signUpUser(email, password) {
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
    }
  );
  const data = await res.json();
  if (data.error) {
    if (data.error.message === 'EMAIL_EXISTS') {
      // Login instead to get UID
      return signInUser(email, password);
    }
    throw new Error(`signUp ${email}: ${data.error.message}`);
  }
  return { uid: data.localId, idToken: data.idToken };
}

async function signInUser(email, password) {
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
    }
  );
  const data = await res.json();
  if (data.error) throw new Error(`signIn ${email}: ${data.error.message}`);
  return { uid: data.localId, idToken: data.idToken };
}

// ─── Data Connect REST API ──────────────────────────────────────────────
const DC_BASE_URL = `https://firebasedataconnect.googleapis.com/v1beta/projects/${PROJECT_ID}/locations/${DC_LOCATION}/services/${DC_SERVICE}/connectors/${DC_CONNECTOR}`;

async function executeMutation(operationName, variables, idToken) {
  const res = await fetch(`${DC_BASE_URL}:executeMutation`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${idToken}`,
    },
    body: JSON.stringify({ operationName, variables }),
  });
  const data = await res.json();
  if (data.error || data.errors) {
    const msg = data.error?.message || JSON.stringify(data.errors);
    throw new Error(`Mutation ${operationName} failed: ${msg}`);
  }
  return data;
}

async function executeQuery(operationName, variables, idToken) {
  const res = await fetch(`${DC_BASE_URL}:executeQuery`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${idToken}`,
    },
    body: JSON.stringify({ operationName, variables }),
  });
  const data = await res.json();
  if (data.error || data.errors) {
    const msg = data.error?.message || JSON.stringify(data.errors);
    throw new Error(`Query ${operationName} failed: ${msg}`);
  }
  return data;
}

// ─── Main Seed Flow ─────────────────────────────────────────────────────
async function main() {
  console.log('🔑 STEP 1: Creating Firebase Auth users...\n');

  const uidMap = {};
  let adminIdToken = null;

  for (const user of SEED_USERS) {
    try {
      const result = await signUpUser(user.email, DEFAULT_PASSWORD);
      uidMap[user.email] = { uid: result.uid, role: user.role, displayName: user.displayName };
      console.log(`  ✓ ${user.email} → ${result.uid}`);

      // Keep the admin token for seeding
      if (user.role === 'platform_admin') {
        adminIdToken = result.idToken;
      }
    } catch (err) {
      console.error(`  ✗ ${user.email}: ${err.message}`);
    }
  }

  console.log(`\n  Total: ${Object.keys(uidMap).length} users`);
  console.log(`  Password: ${DEFAULT_PASSWORD}\n`);

  if (!adminIdToken) {
    console.log('⚠️  No admin token — cannot seed Data Connect. Login as admin first.');
    // Try to login as admin
    try {
      const result = await signInUser('admin@vidyanexus.com', DEFAULT_PASSWORD);
      adminIdToken = result.idToken;
    } catch {
      console.error('❌ Cannot login as admin. Exiting.');
      process.exit(1);
    }
  }

  // ─── STEP 2: Seed the Database ──────────────────────────────────────
  console.log('\n📦 STEP 2: Seeding Data Connect...\n');

  const adminUid = uidMap['admin@vidyanexus.com']?.uid;
  const principalUid = uidMap['principal@vidyanexus.com']?.uid;
  const accountantUid = uidMap['accounts@vidyanexus.com']?.uid;
  const teacher1Uid = uidMap['teacher1@vidyanexus.com']?.uid;
  const teacher2Uid = uidMap['teacher2@vidyanexus.com']?.uid;
  const teacher3Uid = uidMap['teacher3@vidyanexus.com']?.uid;
  const parent1Uid = uidMap['parent1@vidyanexus.com']?.uid;
  const parent2Uid = uidMap['parent2@vidyanexus.com']?.uid;
  const parent3Uid = uidMap['parent3@vidyanexus.com']?.uid;
  const parent4Uid = uidMap['parent4@vidyanexus.com']?.uid;
  const parent5Uid = uidMap['parent5@vidyanexus.com']?.uid;

  try {
    // 2a. Create Organization
    console.log('  Creating organization...');
    const orgResult = await executeMutation('CreateOrganization', {
      name: 'Vidya International Academy',
    }, adminIdToken);
    const orgId = orgResult.data?.organization_insert?.id;
    console.log(`  ✓ Organization: ${orgId}`);

    // 2b. Create Branch
    console.log('  Creating branch...');
    const branchResult = await executeMutation('CreateBranch', {
      organizationId: orgId,
      name: 'Main Campus',
      address: '123 Education Lane, Bengaluru, Karnataka 560001',
    }, adminIdToken);
    const branchId = branchResult.data?.branch_insert?.id;
    console.log(`  ✓ Branch: ${branchId}`);

    // 2c. Create Users in DB
    console.log('  Creating user records...');
    const userIds = {};
    for (const [email, info] of Object.entries(uidMap)) {
      const result = await executeMutation('CreateUser', {
        firebaseUid: info.uid,
        organizationId: orgId,
        branchId: branchId,
        name: info.displayName,
        email: email,
        role: info.role,
      }, adminIdToken);
      userIds[email] = result.data?.user_insert?.id;
      console.log(`    ✓ ${email} → ${userIds[email]}`);
    }

    // 2d. Create Academic Year
    console.log('  Creating academic year...');
    const ayResult = await executeMutation('CreateAcademicYear', {
      organizationId: orgId,
      branchId: branchId,
      name: '2025-2026',
      startDate: '2025-06-01',
      endDate: '2026-04-30',
      isActive: true,
    }, adminIdToken);
    const ayId = ayResult.data?.academicYear_insert?.id;
    console.log(`  ✓ Academic Year: ${ayId}`);

    // 2e. Create Classes
    console.log('  Creating classes...');
    const classIds = {};
    const classData = [
      { grade: 1, section: 'A', teacherEmail: 'teacher1@vidyanexus.com' },
      { grade: 2, section: 'A', teacherEmail: 'teacher2@vidyanexus.com' },
      { grade: 3, section: 'A', teacherEmail: 'teacher3@vidyanexus.com' },
      { grade: 1, section: 'B', teacherEmail: null },
      { grade: 2, section: 'B', teacherEmail: null },
    ];
    for (const c of classData) {
      const result = await executeMutation('CreateClass', {
        organizationId: orgId,
        branchId: branchId,
        academicYearId: ayId,
        grade: c.grade,
        section: c.section,
        classTeacherId: c.teacherEmail ? userIds[c.teacherEmail] : null,
      }, adminIdToken);
      const key = `${c.grade}${c.section}`;
      classIds[key] = result.data?.class_insert?.id;
      console.log(`    ✓ Grade ${c.grade}-${c.section}: ${classIds[key]}`);
    }

    // 2f. Create Staff records
    console.log('  Creating staff records...');
    const staffData = [
      { email: 'principal@vidyanexus.com', designation: 'Principal', isClassTeacher: false },
      { email: 'accounts@vidyanexus.com', designation: 'Accounts Manager', isClassTeacher: false },
      { email: 'teacher1@vidyanexus.com', designation: 'Primary Teacher', isClassTeacher: true },
      { email: 'teacher2@vidyanexus.com', designation: 'Primary Teacher', isClassTeacher: true },
      { email: 'teacher3@vidyanexus.com', designation: 'Primary Teacher', isClassTeacher: true },
    ];
    for (const s of staffData) {
      await executeMutation('CreateStaffRecord', {
        userId: userIds[s.email],
        designation: s.designation,
        isClassTeacher: s.isClassTeacher,
      }, adminIdToken);
      console.log(`    ✓ ${s.email}`);
    }

    // 2g. Create Students
    console.log('  Creating students...');
    const studentData = [
      { name: 'Arjun Mehta', classKey: '1A', parentEmail: 'parent1@vidyanexus.com', dob: '2018-03-15' },
      { name: 'Ananya Reddy', classKey: '1A', parentEmail: 'parent2@vidyanexus.com', dob: '2018-07-22' },
      { name: 'Kabir Kumar', classKey: '2A', parentEmail: 'parent3@vidyanexus.com', dob: '2017-01-10' },
      { name: 'Meera Nair', classKey: '2A', parentEmail: 'parent4@vidyanexus.com', dob: '2017-06-05' },
      { name: 'Rohan Gupta', classKey: '3A', parentEmail: 'parent5@vidyanexus.com', dob: '2016-11-20' },
      { name: 'Priya Mehta', classKey: '3A', parentEmail: 'parent1@vidyanexus.com', dob: '2016-02-28' },
      { name: 'Siddharth Reddy', classKey: '1B', parentEmail: 'parent2@vidyanexus.com', dob: '2018-09-12' },
      { name: 'Aisha Kumar', classKey: '2B', parentEmail: 'parent3@vidyanexus.com', dob: '2017-04-18' },
    ];
    for (const s of studentData) {
      await executeMutation('CreateStudent', {
        organizationId: orgId,
        branchId: branchId,
        classId: classIds[s.classKey],
        parentId: userIds[s.parentEmail],
        name: s.name,
        dob: s.dob,
      }, adminIdToken);
      console.log(`    ✓ ${s.name} (${s.classKey})`);
    }

    // 2h. Create Fee Configs
    console.log('  Creating fee configs...');
    const feeData = [
      { name: 'Tuition Fee', amount: 45000, frequency: 'yearly' },
      { name: 'Lab Fee', amount: 5000, frequency: 'yearly' },
      { name: 'Transport Fee', amount: 2000, frequency: 'monthly' },
      { name: 'Activity Fee', amount: 3000, frequency: 'yearly' },
    ];
    for (const f of feeData) {
      await executeMutation('CreateFeeConfig', {
        organizationId: orgId,
        branchId: branchId,
        name: f.name,
        amount: f.amount,
        frequency: f.frequency,
      }, adminIdToken);
      console.log(`    ✓ ${f.name}: ₹${f.amount}/${f.frequency}`);
    }

    // 2i. Create Holidays
    console.log('  Creating holidays...');
    const holidayData = [
      { title: 'Republic Day', date: '2026-01-26' },
      { title: 'Holi', date: '2026-03-17' },
      { title: 'Good Friday', date: '2026-04-03' },
      { title: 'Independence Day', date: '2025-08-15' },
      { title: 'Gandhi Jayanti', date: '2025-10-02' },
      { title: 'Diwali', date: '2025-10-20' },
      { title: 'Christmas', date: '2025-12-25' },
    ];
    for (const h of holidayData) {
      await executeMutation('AddHoliday', {
        branchId: branchId,
        title: h.title,
        date: h.date,
      }, adminIdToken);
      console.log(`    ✓ ${h.title} (${h.date})`);
    }

    // 2j. Create Events
    console.log('  Creating events...');
    const eventData = [
      { title: 'Annual Day', description: 'Annual celebration with cultural programs', eventDate: '2026-02-15' },
      { title: 'Science Fair', description: 'Student science project exhibition', eventDate: '2026-01-20' },
      { title: 'Sports Day', description: 'Inter-class sports competition', eventDate: '2025-12-10' },
      { title: 'Parent-Teacher Meeting', description: 'Mid-year PTM for all classes', eventDate: '2025-11-15' },
    ];
    for (const e of eventData) {
      await executeMutation('CreateEvent', {
        branchId: branchId,
        title: e.title,
        description: e.description,
        eventDate: e.eventDate,
      }, adminIdToken);
      console.log(`    ✓ ${e.title}`);
    }

    // 2k. Create some Timetable entries
    console.log('  Creating timetable entries...');
    const subjects = ['Mathematics', 'English', 'Science', 'Hindi', 'Social Studies', 'Art'];
    for (const classKey of ['1A', '2A', '3A']) {
      const classId = classIds[classKey];
      const teacherIdx = classKey === '1A' ? 0 : classKey === '2A' ? 1 : 2;
      const teacherEmail = `teacher${teacherIdx + 1}@vidyanexus.com`;
      for (let day = 1; day <= 5; day++) {
        for (let period = 1; period <= 6; period++) {
          await executeMutation('CreateTimetableEntry', {
            classId: classId,
            dayOfWeek: day,
            periodNumber: period,
            subject: subjects[(day + period) % subjects.length],
            teacherId: userIds[teacherEmail],
          }, adminIdToken);
        }
      }
      console.log(`    ✓ Grade ${classKey}: 30 periods`);
    }

    console.log('\n✅ SEED COMPLETE!');
    console.log('\n📊 Summary:');
    console.log(`  Organizations: 1`);
    console.log(`  Branches: 1`);
    console.log(`  Users: ${Object.keys(userIds).length}`);
    console.log(`  Academic Years: 1`);
    console.log(`  Classes: ${Object.keys(classIds).length}`);
    console.log(`  Students: ${studentData.length}`);
    console.log(`  Staff: ${staffData.length}`);
    console.log(`  Fee Configs: ${feeData.length}`);
    console.log(`  Holidays: ${holidayData.length}`);
    console.log(`  Events: ${eventData.length}`);
    console.log(`  Timetable entries: 90`);
    console.log(`\n🔐 Login credentials for all users: email / ${DEFAULT_PASSWORD}`);

  } catch (err) {
    console.error('\n❌ Seed error:', err.message);
    console.error(err);
  }

  // Save UID map
  const fs = await import('fs');
  fs.writeFileSync('scripts/uid-map.json', JSON.stringify(uidMap, null, 2), 'utf-8');
  console.log('\n💾 UID map saved to scripts/uid-map.json');

  process.exit(0);
}

main();
