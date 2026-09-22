import {request} from 'node:http';

const baseUrl = process.env.API_BASE_URL ?? 'http://localhost:4000';
const accessToken = process.env.SMOKE_ACCESS_TOKEN;

function post(path, body, token) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseUrl);
    const payload = JSON.stringify(body);
    const req = request(url, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'content-length': Buffer.byteLength(payload),
        ...(token ? {authorization: `Bearer ${token}`} : {}),
      },
    }, (res) => {
      let data = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => resolve({status: res.statusCode, body: data ? JSON.parse(data) : null}));
    });
    req.on('error', reject);
    req.end(payload);
  });
}

const unauth = await post('/api/guarded-mutation', {operation: 'CreateBranch', input: {}});
console.log(`unauthenticated_guarded_write_status=${unauth.status}`);
if (unauth.status !== 401) {
  console.error('Expected unauthenticated guarded write to return 401.');
  process.exit(1);
}

if (!accessToken) {
  console.log('authenticated_guarded_write_status=skipped_missing_SMOKE_ACCESS_TOKEN');
  process.exit(0);
}

const auth = await post('/api/guarded-mutation', {
  operation: 'CreateBranch',
  input: {
    organizationId: process.env.SMOKE_ORGANIZATION_ID,
    name: `Smoke Branch ${Date.now()}`,
    address: 'Smoke test',
  },
}, accessToken);
console.log(`authenticated_guarded_write_status=${auth.status}`);
if (auth.status < 200 || auth.status >= 300) {
  console.error(JSON.stringify(auth.body));
  process.exit(1);
}
