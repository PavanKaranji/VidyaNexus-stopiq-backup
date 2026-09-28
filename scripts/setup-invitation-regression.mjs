import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
process.env.NODE_ENV='test';
const {pendingBranchUsers,resendBranchSetup}=require('../server/neon-api/src/setup_invitations');
const {authConfig}=require('../server/neon-api/src/auth_config');

function fixture(overrides={}) {
  const user={id:'target',branch_id:'branch-a',role:'principal',email:'pending@example.test',name:'Pending',is_active:true,password_hash:null,password_set_at:null,...overrides};
  const state={tokens:[],audits:[],requests:0,sends:[],queries:[]};
  const caller={id:'actor',role:'platform_admin'};
  const eligible=()=>user.is_active&&!user.password_hash&&!user.password_set_at&&['principal','administrator','accountant'].includes(user.role);
  const client={query:async(sql,args=[])=>{
    state.queries.push(sql);
    if(['begin','commit','rollback'].includes(sql)||sql.includes('pg_advisory_xact_lock'))return {rows:[]};
    if(sql.startsWith('select id,name,email,role'))return {rows:eligible()&&args[0]===user.branch_id?[user]:[]};
    if(sql.startsWith('select id,email from users'))return {rows:eligible()&&args[0]===user.id&&args[1]===user.branch_id?[user]:[]};
    if(sql.includes('as email_count'))return {rows:[{email_count:state.requests,ip_count:state.requests}]};
    if(sql.startsWith('insert into login_attempts')){state.requests++;return {rows:[]};}
    if(sql.includes('from users u'))return {rows:[user]};
    if(sql.includes('from users where id=')&&sql.includes('for update'))return {rows:[user]};
    if(sql.startsWith('update password_reset_tokens set used_at=now()')){state.tokens.forEach(t=>{if(!t.used_at)t.used_at='revoked';});return {rows:[]};}
    if(sql.includes('insert into password_reset_tokens')){const row={id:`token-${state.tokens.length}`,expires_at:args[3],used_at:null};state.tokens.push(row);return {rows:[row]};}
    if(sql.startsWith('insert into setup_invitation_audit')){state.audits.push(args);return {rows:[]};}
    if(sql.startsWith('update password_reset_tokens set used_at=coalesce')){state.tokens.find(t=>t.id===args[0]).used_at='failed';return {rows:[]};}
    throw new Error(sql);
  }};
  const sendPasswordEmail=async message=>state.sends.push(message);
  return {client,caller,user,state,sendPasswordEmail,send:(branch='branch-a',target='target')=>resendBranchSetup(client,caller,branch,target,{ipAddress:'127.0.0.1'},{sendPasswordEmail})};
}

test('pending same-branch resend invalidates old token, records actor/target/branch and never returns token',async()=>{
  for(const role of ['platform_admin','super_admin']){
    const f=fixture();f.caller.role=role;
    assert.deepEqual(await f.send(),{ok:true});assert.deepEqual(await f.send(),{ok:true});
    assert.equal(f.state.tokens[0].used_at,'revoked');assert.equal(f.state.tokens[1].used_at,null);
    assert.deepEqual(f.state.audits,[['actor','target','branch-a','token-0'],['actor','target','branch-a','token-1']]);
    assert.equal(f.state.sends.length,2);
  }
});
test('active, previously activated, other-branch and excluded-role users are refused',async()=>{
  for(const overrides of [{password_hash:'hash'},{password_set_at:'2026-01-01'},{role:'teacher'},{is_active:false}]){
    const f=fixture(overrides);await assert.rejects(f.send(),{status:403});assert.equal(f.state.tokens.length,0);
  }
  const f=fixture();await assert.rejects(f.send('branch-b'),{status:403});
  assert.deepEqual(await pendingBranchUsers(f.client,f.caller,'branch-b'),{users:[]});
  assert.equal(f.state.tokens.length,0);
});
test('non-platform callers denied on listing and resend',async()=>{
  for(const role of ['principal','administrator','accountant','teacher','parent','admin']){
    const f=fixture();f.caller.role=role;
    await assert.rejects(f.send(),{status:403});await assert.rejects(pendingBranchUsers(f.client,f.caller,'branch-a'),{status:403});
  }
});
test('resend rate limit blocks the sixth request before new tokens or audit rows',async()=>{
  const f=fixture();for(let i=0;i<5;i++)await f.send();await assert.rejects(f.send(),{status:429});assert.equal(f.state.tokens.length,5);assert.equal(f.state.audits.length,5);
});
test('failed delivery revokes the new token and still retains the issuance audit',async()=>{
  const f=fixture();await assert.rejects(resendBranchSetup(f.client,f.caller,'branch-a','target',{}, {sendPasswordEmail:async()=>{throw new Error('delivery failed');}}));
  assert.equal(f.state.tokens[0].used_at,'failed');assert.equal(f.state.audits.length,1);
});
test('setup TTL is configurable independently of reset TTL',()=>{
  const before=process.env.PASSWORD_SETUP_TTL_HOURS;
  try{delete process.env.PASSWORD_SETUP_TTL_HOURS;assert.equal(authConfig().passwordSetupTtlHours,72);process.env.PASSWORD_SETUP_TTL_HOURS='48';assert.equal(authConfig().passwordSetupTtlHours,48);assert.equal(authConfig().passwordResetTtlMinutes,30);process.env.PASSWORD_SETUP_TTL_HOURS='bad';assert.throws(authConfig);}
  finally{if(before===undefined)delete process.env.PASSWORD_SETUP_TTL_HOURS;else process.env.PASSWORD_SETUP_TTL_HOURS=before;}
});

test('production platform responses contain no raw setup token',async()=>{
  const keys=['NODE_ENV','JWT_ACCESS_SECRET','REFRESH_TOKEN_PEPPER','PASSWORD_RESET_TOKEN_PEPPER'];
  const before=Object.fromEntries(keys.map(key=>[key,process.env[key]]));
  try {
    process.env.NODE_ENV='production';
    for(const key of keys.slice(1))process.env[key]='production-test-secret-'.repeat(3);
    const f=fixture();const response=await f.send();
    assert.deepEqual(response,{ok:true});assert.equal(JSON.stringify(response).includes(f.state.sends[0].token),false);
  } finally {for(const key of keys){if(before[key]===undefined)delete process.env[key];else process.env[key]=before[key];}}
});
