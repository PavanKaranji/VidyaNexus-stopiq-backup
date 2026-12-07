// Local-only B3 rehearsal. Never loads .env, DATABASE_URL or an existing database.
const fs=require('node:fs'),path=require('node:path'),net=require('node:net');
const {spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'../..');
async function main(){
 const bin=process.env.STOPIQ_PG_BIN??'/opt/homebrew/bin';
 for(const name of ['initdb','pg_ctl','createdb','dropdb','psql'])if(!fs.existsSync(path.join(bin,name)))throw Error(`Install local PostgreSQL yourself; missing ${name}`);
 const directory=fs.mkdtempSync('/tmp/stopiq-b3-rehearsal-');
 const probe=net.createServer();await new Promise(r=>probe.listen(0,'127.0.0.1',r));const port=probe.address().port;await new Promise(r=>probe.close(r));
 const env={PATH:`${path.dirname(process.execPath)}:${bin}:/usr/bin:/bin`,LC_ALL:'C',NODE_ENV:'test',STOPIQ_CONFIRM_LOCAL_SYNTHETIC:'yes',STOPIQ_LOCAL_DATABASE_URL:`postgresql://stopiq_test@127.0.0.1:${port}/stopiq_b2_test`};
 if(process.env.STOPIQ_B31_EMULATORS==='true') {
  if(process.env.GCLOUD_PROJECT!=='demo-stopiq')throw Error('demo emulator project required');
  env.GCLOUD_PROJECT='demo-stopiq';env.STOPIQ_B31_EMULATORS='true';
  for(const key of ['FIRESTORE_EMULATOR_HOST','FIREBASE_AUTH_EMULATOR_HOST','FIREBASE_DATABASE_EMULATOR_HOST']){
   if(!/^127\.0\.0\.1:\d+$/.test(process.env[key]??''))throw Error('loopback emulator required');env[key]=process.env[key];
  }
 }
 const run=(name,args)=>{const result=spawnSync(path.join(bin,name),args,{cwd:root,env,encoding:'utf8'});if(result.status!==0)throw Error(`${name} failed: ${result.stderr}`);return result.stdout;};
 const args=['-h','127.0.0.1','-p',String(port),'-U','stopiq_test'];let started=false;
 try{
  run('initdb',['-D',`${directory}/data`,'--no-locale','--encoding=UTF8','--auth=trust','--username=stopiq_test']);
  run('pg_ctl',['-D',`${directory}/data`,'-l',`${directory}/server.log`,'-o',`-h 127.0.0.1 -p ${port} -k ${directory}`,'-w','start']);started=true;
  for(const [i,file] of ['b3-postgres.test.cjs','local-postgres.test.cjs'].entries()){
   if(run('psql',[...args,'-d','postgres','-Atc','SHOW data_directory']).trim()!==`${directory}/data`)throw Error('Temporary cluster identity mismatch');
   if(i)run('dropdb',[...args,'stopiq_b2_test']);run('createdb',[...args,'stopiq_b2_test']);
   const test=spawnSync(process.execPath,['--require','./scripts/stopiq/local-only.cjs','--test',`scripts/stopiq/${file}`],{cwd:root,env,encoding:'utf8',timeout:120000});
   fs.writeFileSync(`${directory}/${file}.log`,`${test.stdout??''}\n${test.stderr??''}`);
   console.log(`${file}: ${test.status===0?'PASS':'FAIL'} (run on ${process.version})`);
   if(test.status!==0)throw Error(`See ${directory}/${file}.log`);
  }
 }finally{if(started)run('pg_ctl',['-D',`${directory}/data`,'-m','fast','-w','stop']);console.log(`Synthetic evidence only: ${directory}`);}
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
