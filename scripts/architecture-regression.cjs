const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const assert = require('node:assert/strict');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const req = Module.createRequire(path.join(root, 'package.json'));
const ts = req('typescript');
req('reflect-metadata');
const options = {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2021, experimentalDecorators: true, emitDecoratorMetadata: true, esModuleInterop: true};
require.extensions['.ts'] = (m, filename) => m._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:options}).outputText, filename);
const names = ['Auth','Students','Teachers','Courses','Enrollments','Attendances','Grades'];
const main = fs.readFileSync(path.join(root,'src/main.ts'),'utf8');
const monolithic = main.includes('class ApiService');
let api, controllers, dto;
const tables = { students:[{studentId:1,firstName:'Ada',lastName:'Test',email:'ada@example.test',yearLevel:1},{studentId:2,firstName:'Grace',lastName:'Test',email:'grace@example.test',yearLevel:2}], teachers:[{teacherId:7}], courses:[{courseId:3,teacherId:7,courseName:'Science',description:'Original'}], enrollments:[{enrollmentId:4,studentId:1,courseId:3,status:'Active'}], attendances:[{attendanceId:5,enrollmentId:4,status:'Present'}], grades:[{gradeId:6,enrollmentId:4,teacherId:7,gradeValue:95}], accounts:[] };
const ids = {students:'studentId',teachers:'teacherId',courses:'courseId',enrollments:'enrollmentId',attendances:'attendanceId',grades:'gradeId'};
const queries=[];
const db={getRepository(table){
 const rows=tables[table];
 const matches=(row,where)=>Object.entries(where).every(([key,value])=>row[key]===value);
 return {
  async findOneBy(where){return rows.find(row=>matches(row,where))||null;},
  async findBy(where){return rows.filter(row=>matches(row,where));},
  async save(row){const id=ids[table]||'id';if(!row[id])row[id]=Math.max(0,...rows.map(r=>r[id]))+1;const i=rows.findIndex(r=>r[id]===row[id]);if(i<0)rows.push(row);else rows[i]=row;return row;},
  async remove(row){rows.splice(rows.indexOf(row),1);return row;},
  createQueryBuilder(){const query={table,where:[],joins:[],skip:0,take:0};queries.push(query);return {andWhere(sql,args){query.where.push({sql,args});return this;},innerJoin(...args){query.joins.push(args);return this;},orderBy(...args){query.order=args;return this;},skip(value){query.skip=value;return this;},take(value){query.take=value;return this;},async getMany(){return rows.filter(row=>query.where.every(({sql,args})=>!sql.startsWith('r.studentId')||row.studentId===args.sid)).slice(query.skip,query.skip+query.take);}};}
 };
}};
if(monolithic){
 const extra='\nexport {ApiService,studentsBody,studentsPatch,'+names.map(n=>n+'Controller').join(',')+'};';
 const mod=new Module(path.join(root,'src/__baseline__.js'),module);mod.filename=path.join(root,'src/__baseline__.js');mod.paths=Module._nodeModulePaths(path.join(root,'src'));
 mod._compile(ts.transpileModule(main.replace('void main();','')+extra,{compilerOptions:options}).outputText,mod.filename);
 api=new mod.exports.ApiService(db);controllers=names.map(n=>mod.exports[n+'Controller']);dto=[mod.exports.studentsBody,mod.exports.studentsPatch];
}else{
 const {ApiRepository}=req('./src/repositories/api.repository.ts');
 const {ApiService}=req('./src/services/api.service.ts');
 api=new ApiService(new ApiRepository(db));controllers=names.map(n=>req('./src/controllers/'+n.toLowerCase()+'.controller.ts')[n+'Controller']);
 dto=[req('./src/dto/students-create.dto.ts').StudentsCreateDto,req('./src/dto/students-update.dto.ts').StudentsUpdateDto];
}
async function status(fn,code){await assert.rejects(fn,e=>e.getStatus()===code);}
(async()=>{
 let count=0;
 for(const c of controllers)for(const key of Object.getOwnPropertyNames(c.prototype)){const fn=c.prototype[key];if(typeof fn==='function'&&Reflect.getMetadata('method',fn)!==undefined)count++;}
 assert.equal(count,36);console.log('routes=36');
 const validate=req('class-validator').validate;
 assert.equal((await validate(Object.assign(new dto[0](),{firstName:'Ada',lastName:'Test',email:'ada@example.test',yearLevel:1}))).length,0);
 assert.ok((await validate(Object.assign(new dto[0](),{email:'bad',yearLevel:9}))).length>0);
 assert.equal((await validate(new dto[1]())).length,0);
 assert.ok((await validate(Object.assign(new dto[1](),{email:null}))).length>0);
 console.log('validation=valid create accepted; invalid create/null patch rejected; empty patch accepted');
 const admin={id:1,role:'admin'}, student={id:2,role:'student',studentId:1};
 const created=await api.save('students',admin,{firstName:'New',lastName:'Test',email:'new@example.test',yearLevel:1});assert.equal(created.studentId,3);
 await api.save('students',admin,{yearLevel:2},3);assert.equal((await api.one('students',3)).yearLevel,2);
 await api.remove('students',admin,3);await status(()=>api.one('students',3),404);
 console.log('crud=create 3; patch yearLevel=2; delete; read=404');
 await status(()=>api.access('students',student,{studentId:2}),403);
 await status(()=>api.identity({headers:{}}),401);
 await status(()=>api.list('students',admin,{page:'0'}),400);
 await status(()=>api.list('students',admin,{page:'1000001'}),400);
 console.log('guards=foreign student 403; missing token 401; invalid pagination 400');
 await api.list('students',student,{limit:'999'});assert.equal(queries.at(-1).take,100);assert.equal(queries.at(-1).where[0].args.sid,1);
 await api.list('grades',{role:'teacher',teacherId:7},{enrollmentId:'4',page:'2',limit:'5'});
 const query=queries.at(-1);assert.equal(query.joins.length,2);assert.equal(query.where[0].args.tid,7);assert.equal(query.where[1].args.eid,4);assert.equal(query.skip,5);
 // Unrelated resources historically ignore the enrollmentId filter.
 await api.list('students',admin,{enrollmentId:'ignored'});
 console.log('queries=student scope; teacher scope; enrollment filter; pagination; unrelated filter ignored');
 await api.save('courses',admin,{courseName:'Updated',teacherId:7},3,true);assert.equal(tables.courses[0].description,null);
 tables.enrollments[0].status='Inactive';await status(()=>api.save('attendances',{role:'teacher',teacherId:7},{enrollmentId:4,status:'Present'}),400);tables.enrollments[0].status='Active';
 console.log('rules=course replace clears description; inactive enrollment rejected 400');
 const c=new controllers[1](api);const identity=api.identity;api.identity=async()=>student;
 const enrollments=await c.enrollments({headers:{}},1);assert.equal(enrollments.data[0].enrollmentId,4);
 const report=await c.report({headers:{}},1);assert.equal(report.data[0].attendance[0].attendanceId,5);assert.equal(report.data[0].grades[0].gradeValue,95);api.identity=identity;
 console.log('reports=enrollment 4; attendance 5; grade 95');
 if(!monolithic){
  const {Test}=req('@nestjs/testing');const {AppModule}=req('./src/app.module.ts');const {DataSource}=req('typeorm');
  const module=await Test.createTestingModule({imports:[AppModule]}).overrideProvider(DataSource).useValue(db).compile();
  for(const C of controllers)assert.ok(module.get(C));await module.close();
 }
 console.log('PASS');
})().catch(e=>{console.error(e);process.exitCode=1;});
