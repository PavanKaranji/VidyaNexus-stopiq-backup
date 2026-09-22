import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);}
test('web and mobile have no retired facade or Firebase Auth/Data Connect/Storage imports',()=>{
 const forbidden=/(?:import|export|require)[\s\S]*?(?:from\s*|\()?["'][^"'\n]*(?:dataconnect|data-connect|firebase_auth|firebase\/auth|firebase_storage|firebase\/storage|cloud_functions|services\/firebase(?=[."']))[^"'\n]*["']/g;
 for(const dir of ['web/src','mobile/lib'])for(const file of files(path.join(root,dir)).filter(f=>/\.(?:tsx?|dart|[cm]?js)$/.test(f))){
  const source=readFileSync(file,'utf8');
  // Match each import declaration independently, not unrelated UI strings.
  const imports=source.match(/(?:^|\n)\s*(?:import|export)[^;]*;|require\([^)]*\)/g)||[];
  for(const declaration of imports){forbidden.lastIndex=0;assert.ok(!forbidden.test(declaration),`${path.relative(root,file)}: retired client import`);}
 }
});
test('client packages exclude retired Firebase SDK dependencies; FCM transport remains permitted',()=>{
 const web=JSON.parse(readFileSync(path.join(root,'web/package.json'),'utf8'));
 for(const group of ['dependencies','devDependencies'])for(const name of Object.keys(web[group]||{}))assert.ok(!['firebase','@firebase/data-connect'].includes(name));
 const mobile=readFileSync(path.join(root,'mobile/pubspec.yaml'),'utf8');
 assert.doesNotMatch(mobile,/^\s+(firebase_auth|firebase_data_connect|firebase_storage|cloud_functions):/m);
});
