import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const service=createRequire(import.meta.url)('../server/neon-api/src/learning_resources');
const caller=(role='teacher',branch='b')=>({id:'u',role,branch_id:branch,organization_id:'o'});
function db({assigned=true,linked=true}={}){return {query:async(sql)=>{
 if(sql.startsWith('select * from classes'))return {rows:[{id:'c',branch_id:'b',organization_id:'o',class_teacher_id:'other'}]};
 if(sql.includes('from students'))return {rows:[],rowCount:linked?1:0};
 if(sql.includes('union select'))return {rows:[],rowCount:assigned?1:0};
 return {rows:[],rowCount:0};
}};}
test('resource writes require teacher assignment and deny cross-branch teachers and principals',async()=>{
 await service.access(db(),caller(),'c',true);
 await assert.rejects(service.access(db({assigned:false}),caller(),'c',true),e=>e.code==='permission-denied');
 for(const role of ['teacher','principal'])await assert.rejects(service.access(db(),caller(role,'foreign'),'c',true),e=>e.code==='permission-denied');
});
test('parent resources require a linked child and parents cannot upload',async()=>{
 await service.access(db(),caller('parent'),'c');
 await service.access(db(),caller('parent','other-child-branch'),'c');
 await assert.rejects(service.access(db({linked:false}),caller('parent'),'c'),e=>e.code==='permission-denied');
 await assert.rejects(service.access(db(),caller('parent'),'c',true),e=>e.code==='permission-denied');
});
test('resource attachments validate bytes, not client file extensions',()=>{
 const input={file:{filename:'lesson.pdf',base64:Buffer.from('%PDF-1.4\n').toString('base64')}};
 assert.equal(service.attachment(input).type,'application/pdf');
 assert.throws(()=>service.attachment({file:{filename:'fake.pdf',base64:Buffer.from('<script>').toString('base64')}}),e=>e.code==='invalid-argument');
});
