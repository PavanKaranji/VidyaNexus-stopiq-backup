const path=require('path');
const {randomUUID}=require('crypto');
const {ApiError}=require('./errors');
const {createAttendanceService}=require('../../../functions/attendance');
const {FilesystemPaymentProofStorage}=require('./payment_proof_storage');
const a=createAttendanceService(ApiError);
function storage(){const root=process.env.LEARNING_RESOURCE_STORAGE_ROOT;if(!root&&process.env.NODE_ENV==='production')throw new ApiError('failed-precondition','Learning resource storage is not configured.');return new FilesystemPaymentProofStorage(path.resolve(root||'.local/learning-resources'));}
async function access(c,u,classId,write=false){const schoolClass=await a.schoolClass(c,classId);
 if(u?.role==='parent'&&!write){if(!(await c.query('select s.id from students s join branches b on b.id=s.branch_id join organizations o on o.id=s.organization_id where s.class_id=$1 and s.parent_id=$2 and b.is_active and o.is_active',[classId,u.id])).rowCount)throw new ApiError('permission-denied','This class is not linked to your child in an active school.');}
 else a.scope(u,schoolClass,write?['principal','teacher']:['principal','teacher']);
 if(u.role==='teacher'&&schoolClass.class_teacher_id!==u.id){if(!(await c.query(`select id from class_subjects where class_id=$1 and teacher_id=$2 and is_active union select class_subject_id as id from teacher_subjects where class_id=$1 and teacher_id=$2 union select id from timetable where class_id=$1 and teacher_id=$2`,[classId,u.id])).rowCount)throw new ApiError('permission-denied','Class assignment required.');}
 return schoolClass;
}
async function list(c,u,classId){await access(c,u,classId);return {resources:(await c.query(`select r.id,r.title,r.description,r.due_date::text as "dueDate",r.filename,r.created_at as "createdAt",s.subject_name as subject from learning_resources r join class_subjects s on s.id=r.class_subject_id where r.class_id=$1 order by r.created_at desc,r.id`,[classId])).rows,subjects:(await c.query('select id,subject_name as name from class_subjects where class_id=$1 and is_active order by subject_name',[classId])).rows};}
function attachment(input){if(!input.file)return null;const f=input.file;
 if(typeof f.base64!=='string'||f.base64.length>12*1024*1024||typeof f.filename!=='string')throw new ApiError('invalid-argument','Invalid attachment.');
 const buffer=Buffer.from(f.base64,'base64');if(!buffer.length||buffer.length>8*1024*1024)throw new ApiError('invalid-argument','Attachment must be at most 8 MB.');
 const pdf=buffer.subarray(0,5).toString()==='%PDF-',png=buffer.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),jpg=buffer[0]===255&&buffer[1]===216&&buffer[2]===255;
 if(!pdf&&!png&&!jpg)throw new ApiError('invalid-argument','Attach a PDF, PNG or JPEG file.');
 return {buffer,type:pdf?'application/pdf':png?'image/png':'image/jpeg',name:path.basename(f.filename).replace(/[\r\n\x00-\x1f]/g,'').slice(0,160)||'attachment'};
}
async function save(c,u,input,store=storage()){
 if(!input||typeof input.title!=='string'||!input.title.trim()||input.title.length>160||typeof input.description!=='string'||input.description.length>5000)throw new ApiError('invalid-argument','Title and valid description required.');
 const cls=await access(c,u,input.classId,true);const subject=(await c.query('select id from class_subjects where id=$1 and class_id=$2 and is_active',[input.classSubjectId,cls.id])).rows[0];if(!subject)throw new ApiError('permission-denied','Subject must belong to this class.');
 const due=input.dueDate?a.dateOnly(input.dueDate):null;
 const file=attachment(input),id=randomUUID(),key=file?`org-${cls.organization_id}/branch-${cls.branch_id}/class-${cls.id}/${id}`:null;
 let written=false;await c.query('begin');try{
  if(file){await store.put(key,file.buffer);written=true;}
  await c.query('insert into learning_resources(id,organization_id,branch_id,academic_year_id,class_id,class_subject_id,title,description,due_date,storage_provider,storage_key,filename,content_type,created_by) values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)',[id,cls.organization_id,cls.branch_id,cls.academic_year_id,cls.id,subject.id,input.title.trim(),input.description.trim(),due,file?store.provider:null,key,file?.name??null,file?.type??null,u.id]);
  const children=(await c.query("select s.id,s.parent_id from students s join users u on u.id=s.parent_id where s.class_id=$1 and lower(s.status)='active' and u.is_active and u.role='parent'",[cls.id])).rows;
  for(const child of children){const n=(await c.query("insert into notifications(organization_id,branch_id,user_id,student_id,class_id,title,message,type,metadata,created_by) values($1,$2,$3,$4,$5,$6,$7,'learning_resource',$8,$9) returning id",[cls.organization_id,cls.branch_id,child.parent_id,child.id,cls.id,due?'New assignment':'New material',input.title.trim(),JSON.stringify({resourceId:id,studentId:child.id}),u.id])).rows[0];await c.query('insert into notification_push_deliveries(notification_id,device_id) select $1,id from push_devices where user_id=$2 and is_active on conflict do nothing',[n.id,child.parent_id]);}
  await c.query('commit');return {id};
 }catch(e){await c.query('rollback');if(written)await store.delete(key);throw e;}
}
async function download(c,u,id){const r=(await c.query('select * from learning_resources where id=$1',[id])).rows[0];if(!r)throw new ApiError('not-found','Resource not found.');await access(c,u,r.class_id);if(!r.storage_key)throw new ApiError('not-found','No attachment.');return {bytes:await storage().get(r.storage_key),filename:r.filename,type:r.content_type};}
module.exports={list,save,download,access,attachment};
