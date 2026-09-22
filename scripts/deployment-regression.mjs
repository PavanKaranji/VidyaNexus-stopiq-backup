import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdtempSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import net from 'node:net';
import tls from 'node:tls';
import {apiBaseUrl} from '../web/api-config.mjs';
const require = createRequire(import.meta.url);
const {Client} = require('pg');
const express = require('express');
const {verifiedDatabaseConfig} = require('../server/neon-api/src/database_config');
const {createPasswordEmailSender, passwordEmailConfig} = require('../server/neon-api/src/password_email');
const {trustedProxyHops, listenConfig, validateProductionConfig} = require('../server/neon-api/src/deployment_config');
const {PgAuthStore} = require('../server/neon-api/src/auth_store');

test('patched SheetJS preserves spreadsheet template/import round trips', () => {
  const xlsx = require('../web/node_modules/xlsx');
  assert.equal(xlsx.version, '0.20.3');
  const rows = [{Name:'Test Student', Grade:4, Amount:1200}];
  const workbook = xlsx.utils.book_new();
  xlsx.utils.book_append_sheet(workbook, xlsx.utils.json_to_sheet(rows), 'Import');
  for (const bookType of ['xlsx', 'xls', 'csv']) {
    const bytes = xlsx.write(workbook, {type:'buffer', bookType});
    const parsed = xlsx.read(bytes, {type:'buffer'});
    assert.deepEqual(xlsx.utils.sheet_to_json(parsed.Sheets[parsed.SheetNames[0]]), rows);
  }
});

test('Resend receives a single-use fragment link and stable idempotency key', async () => {
  for (const purpose of ['setup', 'reset']) {
    const send = createPasswordEmailSender({apiKey:'test-key',from:'School <sender@example.test>',webOrigin:'https://school.example.test'}, async (url, init) => {
      assert.equal(url, 'https://api.resend.com/emails');
      assert.equal(init.headers.Authorization, 'Bearer test-key');
      assert.equal(init.headers['Idempotency-Key'], 'password-request-id');
      const email = JSON.parse(init.body);
      assert.deepEqual(email.to, ['parent@example.test']);
      const link = new URL(email.text.match(/https:\/\/\S+/)[0]);
      assert.equal(link.origin, 'https://school.example.test');
      assert.equal(link.pathname, '/login');
      assert.equal(link.search, '');
      assert.equal(new URLSearchParams(link.hash.slice(1)).get(purpose === 'setup' ? 'setupToken' : 'resetToken'), 'test+token');
      assert.ok(init.signal instanceof AbortSignal);
      return Response.json({id:'provider-message'});
    });
    assert.deepEqual(await send({email:'parent@example.test',token:'test+token',purpose,expiresAt:'2030-01-01T00:00:00Z',requestId:'request-id'}), {id:'provider-message'});
  }
});

test('Resend rejection and network failure expose only a safe 503', async () => {
  for (const fetcher of [async () => Response.json({message:'SECRET recipient@example.test'}, {status:403}), async () => {throw new Error('SECRET timeout');}]) {
    const send = createPasswordEmailSender({apiKey:'key',from:'sender@example.test',webOrigin:'https://school.example.test'}, fetcher);
    await assert.rejects(() => send({email:'person@example.test',token:'token',purpose:'reset',expiresAt:Date.now()+10000,requestId:'id'}), error => error.status === 503 && !error.message.includes('SECRET'));
  }
});

test('production email configuration fails closed without secrets or for unsafe origins', () => {
  assert.throws(() => passwordEmailConfig({NODE_ENV:'production'}), /required/);
  for (const url of ['http://school.example.test','https://user:pass@school.example.test','https://school.example.test/redirect','https://school.example.test/?next=evil','https://localhost']) {
    assert.throws(() => passwordEmailConfig({NODE_ENV:'production',RESEND_API_KEY:'key',EMAIL_FROM:'sender@example.test',WEB_APP_URL:url}));
  }
  assert.equal(passwordEmailConfig({NODE_ENV:'development'}), null);
});

test('pg TLS verification cannot be weakened by connection-string parameters', () => {
  for (const suffix of ['', '?sslmode=require&uselibpqcompat=true', '?sslmode=disable', '?ssl=no-verify', '?ssl=0&sslmode=no-verify', '?sslrootcert=/nonexistent&sslmode=verify-ca']) {
    const client = new Client(verifiedDatabaseConfig('postgresql://user:secret@db.example.test/database'+suffix));
    assert.equal(client.connectionParameters.ssl.rejectUnauthorized, true);
    assert.equal(client.connectionParameters.host, 'db.example.test');
  }
  assert.throws(() => verifiedDatabaseConfig('http://localhost/db'));
});

test('real pg TLS handshake rejects an untrusted certificate', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'vidya-tls-'));
  execFileSync('openssl', ['req','-x509','-newkey','rsa:2048','-nodes','-keyout',join(dir,'key.pem'),'-out',join(dir,'cert.pem'),'-days','1','-subj','/CN=localhost'], {stdio:'ignore'});
  const context = tls.createSecureContext({key:readFileSync(join(dir,'key.pem')),cert:readFileSync(join(dir,'cert.pem'))});
  const sockets = new Set();
  const server = net.createServer(socket => {
    sockets.add(socket);socket.on('close', () => sockets.delete(socket));socket.on('error', () => {});
    socket.once('data', () => {socket.write('S');const secure = new tls.TLSSocket(socket,{isServer:true,secureContext:context});secure.on('error',()=>{});});
  });
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  const client = new Client({...verifiedDatabaseConfig(`postgresql://user:secret@localhost:${server.address().port}/test?sslmode=require`),connectionTimeoutMillis:2000});
  try { await assert.rejects(() => client.connect(), error => ['DEPTH_ZERO_SELF_SIGNED_CERT','SELF_SIGNED_CERT_IN_CHAIN'].includes(error.code)); }
  finally {await client.end().catch(()=>{});for(const s of sockets)s.destroy();await new Promise(resolve=>server.close(resolve));rmSync(dir,{recursive:true,force:true});}
});

test('production binding uses PORT and non-loopback host; proxy trust is bounded', () => {
  assert.deepEqual(listenConfig({NODE_ENV:'production',PORT:'10000'}), {port:10000,host:'0.0.0.0'});
  assert.throws(()=>listenConfig({NODE_ENV:'production',HOST:'127.0.0.1'}));
  assert.throws(()=>trustedProxyHops({TRUST_PROXY_HOPS:'true'}));
  assert.throws(()=>trustedProxyHops({TRUST_PROXY_HOPS:'2'}));
  assert.equal(trustedProxyHops({}),0);
});

test('single ingress takes nearest forwarded IP, not spoofed leftmost; direct mode ignores header', async () => {
  for (const hops of ['0','1']) {
    const app = express();app.set('trust proxy',trustedProxyHops({TRUST_PROXY_HOPS:hops}));app.get('/',(req,res)=>res.json({ip:req.ip}));
    const server=await new Promise(resolve=>{const s=app.listen(0,'127.0.0.1',()=>resolve(s));});
    try {
      const response=await fetch(`http://127.0.0.1:${server.address().port}`,{headers:{'X-Forwarded-For':'6.6.6.6, 203.0.113.9'}});
      assert.equal((await response.json()).ip,hops==='1'?'203.0.113.9':'127.0.0.1');
    } finally {await new Promise(resolve=>server.close(resolve));}
  }
});

test('email rate-limit reservation serializes before inserting and rolls back on limit', async () => {
  for (const count of [0,5]) {
    const queries=[];
    const store=new PgAuthStore({query:async(sql,args)=>{queries.push({sql,args});return {rows:[{email_count:count,ip_count:0}]};}});
    if(count)await assert.rejects(()=>store.reservePasswordEmailRequest({email:'a@example.test',ipAddress:'203.0.113.1'}),{status:429});
    else await store.reservePasswordEmailRequest({email:'a@example.test',ipAddress:'203.0.113.1'});
    assert.equal(queries[0].sql,'begin');assert.equal(queries.filter(q=>q.sql.includes('pg_advisory_xact_lock')).length,2);
    assert.equal(queries.at(-1).sql,count?'rollback':'commit');
    const insert=queries.find(q=>q.sql.startsWith('insert into login_attempts'));
    if(count)assert.equal(insert,undefined);else assert.deepEqual(insert.args,['a@example.test','203.0.113.1',true,'password_email_request']);
  }
});

test('production web API config rejects missing/loopback URLs and keeps the correct env name', () => {
  for (const url of [undefined,'http://api.example.test','https://localhost','https://api.example.test/api']) assert.throws(()=>apiBaseUrl(url,true));
  assert.equal(apiBaseUrl('https://api.example.test/',true),'https://api.example.test');
  assert.equal(apiBaseUrl(undefined,false),'http://127.0.0.1:4000');
  const vercel=JSON.parse(readFileSync(new URL('../web/vercel.json',import.meta.url),'utf8'));
  assert.deepEqual(vercel.rewrites,[{source:'/(.*)',destination:'/index.html'}]);
});

test('production startup requires email, persistent storage, origins and strong secrets', () => {
  const before={...process.env};
  try {
    Object.assign(process.env,{NODE_ENV:'production',RENDER:'true',TRUST_PROXY_HOPS:'1',HOST:'0.0.0.0',PORT:'10000',
      RESEND_API_KEY:'test-key',EMAIL_FROM:'sender@example.test',WEB_APP_URL:'https://school.example.test',
      CORS_ORIGINS:'https://school.example.test',DATABASE_URL:'postgresql://user:pass@db.example.test/db',
      PAYMENT_PROOF_STORAGE_ROOT:'/var/data/proofs',LEARNING_RESOURCE_STORAGE_ROOT:'/var/data/resources',
      JWT_ACCESS_SECRET:'a'.repeat(64),REFRESH_TOKEN_PEPPER:'b'.repeat(64),PASSWORD_RESET_TOKEN_PEPPER:'c'.repeat(64)});
    assert.doesNotThrow(validateProductionConfig);
    delete process.env.RESEND_API_KEY;assert.throws(validateProductionConfig,/RESEND_API_KEY/);
    process.env.RESEND_API_KEY='test-key';process.env.CORS_ORIGINS='http://localhost:5173';assert.throws(validateProductionConfig,/CORS_ORIGINS/);
  } finally {for(const key of Object.keys(process.env))if(!(key in before))delete process.env[key];Object.assign(process.env,before);}
});
