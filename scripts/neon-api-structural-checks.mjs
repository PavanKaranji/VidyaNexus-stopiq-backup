import {request} from 'node:http';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {EXPOSED_OPERATIONS} = require('../server/neon-api/src/guarded_mutations');

const baseUrl = process.env.API_BASE_URL ?? 'http://127.0.0.1:4000';

function httpRequest(method, path, body, extraHeaders = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseUrl);
    const payload = body === undefined ? null : JSON.stringify(body);
    const headers = {
      ...extraHeaders,
      ...(payload ? {
        'content-type': 'application/json',
        'content-length': Buffer.byteLength(payload),
      } : {}),
    };
    const req = request(url, {
      method,
      headers,
    }, (res) => {
      let data = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({status: res.statusCode, headers: res.headers, body: data});
      });
    });
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

const health = await httpRequest('GET', '/healthz');
console.log(`healthz_status=${health.status}`);
if (health.status !== 200) process.exit(1);

const corsPreflight = await httpRequest('OPTIONS', '/auth/login', undefined, {
  origin: 'http://localhost:5173',
  'access-control-request-method': 'POST',
  'access-control-request-headers': 'content-type, x-vidya-client',
});
console.log(`cors_preflight_status=${corsPreflight.status}`);
console.log(`cors_preflight_allow_origin=${corsPreflight.headers['access-control-allow-origin'] ?? ''}`);
console.log(`cors_preflight_allow_headers=${corsPreflight.headers['access-control-allow-headers'] ?? ''}`);
if (corsPreflight.status !== 204) process.exit(1);
if (corsPreflight.headers['access-control-allow-origin'] !== 'http://localhost:5173') process.exit(1);
if (!/X-Vidya-Client/i.test(corsPreflight.headers['access-control-allow-headers'] ?? '')) process.exit(1);

const malformed = await httpRequest('POST', '/api/guarded-mutation', {});
console.log(`malformed_missing_auth_status=${malformed.status}`);
if (malformed.status !== 401) process.exit(1);

const schoolReadRoutes = [
  '/api/platform/branches/00000000-0000-4000-8000-000000000001/pending-users',
  '/api/notices/audience',
  '/api/mobile/workspace',
  '/api/class-window/workspace',
  '/api/exams/00000000-0000-4000-8000-000000000001/results',
  '/api/learning-resources?classId=00000000-0000-4000-8000-000000000001',
  '/api/learning-resources/00000000-0000-4000-8000-000000000001/file',
  ...['profile','resources','class-window'].map(view=>`/api/mobile/students/00000000-0000-4000-8000-000000000001/${view}`),
  '/api/notices',
  '/api/notifications',
  '/api/exams/workspace',
  '/api/calendar/workspace',
  '/api/timetable/workspace',
  '/api/leave/workspace',
  '/api/attendance/workspace',
  '/api/attendance/years/00000000-0000-4000-8000-000000000010/calendar',
  '/api/attendance/students/00000000-0000-4000-8000-000000000001?academicYearId=00000000-0000-4000-8000-000000000010',
  '/api/school/branches/00000000-0000-4000-8000-000000000001/academic-setup',
  '/api/school/branches/00000000-0000-4000-8000-000000000001/academic-years/00000000-0000-4000-8000-000000000010/attendance-mode',
  '/api/school/branches/00000000-0000-4000-8000-000000000001/academic-years',
  '/api/school/branches/00000000-0000-4000-8000-000000000001/dashboard',
  '/api/school/branches/00000000-0000-4000-8000-000000000001/staff',
  '/api/school/branches/00000000-0000-4000-8000-000000000001/subjects',
  '/api/school/branches/00000000-0000-4000-8000-000000000001/setup',
  '/api/school/branches/00000000-0000-4000-8000-000000000001/setup-progress',
  '/api/school/branches/00000000-0000-4000-8000-000000000001/students',
  '/api/school/branches/00000000-0000-4000-8000-000000000001/student-promotion-workspace?sourceAcademicYearId=00000000-0000-4000-8000-000000000010',
  '/api/school/branches/00000000-0000-4000-8000-000000000001/student-exit-records?academicYearId=00000000-0000-4000-8000-000000000010&status=passout',
  '/api/school/branches/00000000-0000-4000-8000-000000000001/fees/workspace',
  '/api/school/branches/00000000-0000-4000-8000-000000000001/fees/academic-entries?academicYearId=00000000-0000-4000-8000-000000000010',
  '/api/parent/fees/workspace',
  '/fees/payment-submissions',
  '/fees/payment-submissions/00000000-0000-4000-8000-000000000001',
  '/fees/payment-submissions/00000000-0000-4000-8000-000000000001/screenshot',
];
for (const route of schoolReadRoutes) {
  const response = await httpRequest('GET', route);
  console.log(`${route}_missing_auth_status=${response.status}`);
  if (response.status !== 401) process.exit(1);
}

let passed = 0;
const invitationDenied = await httpRequest('POST', '/api/platform/branches/00000000-0000-4000-8000-000000000001/users/00000000-0000-4000-8000-000000000002/resend-setup', {});
if (invitationDenied.status !== 401) process.exit(1);
console.log('setup_invitation_missing_auth_status=401');
for(const route of ['/api/class-window/drafts','/api/class-window/00000000-0000-4000-8000-000000000001/publish','/api/exams/00000000-0000-4000-8000-000000000001/results','/api/learning-resources']){
 const response=await httpRequest('POST',route,{});
 console.log(`${route}_missing_auth_status=${response.status}`);
 if(response.status!==401)process.exit(1);
}
for (const route of ['/api/notices','/api/notification-devices','/api/notification-devices/unregister','/api/notifications/00000000-0000-4000-8000-000000000001/read','/api/notifications/00000000-0000-4000-8000-000000000001/received']) {
  const response=await httpRequest('POST',route,{});
  console.log(`${route}_missing_auth_status=${response.status}`);
  if(response.status!==401)process.exit(1);
}
for (const route of ['/api/exams','/api/exams/00000000-0000-4000-8000-000000000001','/api/exams/00000000-0000-4000-8000-000000000001/cancel']) {
  const response = await httpRequest('POST',route,{});
  console.log(`${route}_missing_auth_status=${response.status}`);
  if (response.status !== 401) process.exit(1);
}
for(const route of ['/api/calendar/entries','/api/calendar/entries/00000000-0000-4000-8000-000000000001','/api/calendar/entries/00000000-0000-4000-8000-000000000001/publish','/api/calendar/entries/00000000-0000-4000-8000-000000000001/cancel']) {
  const response=await httpRequest('POST',route,{});
  console.log(`${route}_missing_auth_status=${response.status}`);
  if(response.status!==401)process.exit(1);
}
for (const route of ['/api/timetable/rooms','/api/timetable/versions','/api/timetable/versions/00000000-0000-4000-8000-000000000001/publish']) {
  const response = await httpRequest('POST',route,{});
  console.log(`${route}_missing_auth_status=${response.status}`);
  if(response.status!==401)process.exit(1);
}
for (const route of ['/api/leave/requests','/api/leave/requests/00000000-0000-4000-8000-000000000001/decision','/api/leave/requests/00000000-0000-4000-8000-000000000001/finalize-attendance','/api/attendance/period-selection','/api/attendance/records','/api/attendance/records/00000000-0000-4000-8000-000000000001/correct']) {
  const response = await httpRequest('POST',route,{});
  console.log(`${route}_missing_auth_status=${response.status}`);
  if (response.status !== 401) process.exit(1);
}
for (const operation of [...EXPOSED_OPERATIONS].sort()) {
  const response = await httpRequest('POST', '/api/guarded-mutation', {
    operation,
    input: {},
  });
  if (response.status !== 401) {
    console.error(`${operation}=expected_401_got_${response.status}`);
    process.exit(1);
  }
  passed += 1;
}

console.log(`guarded_operations_missing_auth_401=${passed}`);
