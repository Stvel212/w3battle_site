import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fixture,webRequest} from './web-auth-helpers.js';
import {webRoute} from '../src/web-router.js';
import worker from '../src/worker.js';

// The production code uses Workers' bounded streaming primitives, not arrayBuffer().
Object.defineProperty(crypto,'DigestStream',{configurable:true,value:class extends WritableStream {
  constructor() {const h=createHash('sha256');let resolve,reject;const done=new Promise((a,b)=>{resolve=a;reject=b;});super({write:b=>h.update(b),close:()=>resolve(h.digest()),abort:reject});this.digest=done;}
}});
globalThis.FixedLengthStream=class extends TransformStream {
  constructor(size) {let n=0;super({transform(b,c){n+=b.length;if(n>size)throw Error('too long');c.enqueue(b);},flush(){if(n!==size)throw Error('too short');}});}
};
async function call(env,path,options={}) {return worker.fetch(webRequest(path,options),env);}
const admin=(env,path,body,user='admin')=>call(env,'/admin/host-bot'+path,{user,method:body?'POST':'GET',body:body??undefined});
const token='a'.repeat(64);
const machine=(env,path,body,key=token)=>call(env,'/v1/host-bots/bot1'+path,{method:body?'POST':'GET',body,headers:{Authorization:'Bearer '+key}});
async function setup(t) {
  const env=await fixture(t), objects=new Map();
  env.REPLAYS={objects,async get(key){const bytes=objects.get(key);return bytes?{size:bytes.length,body:new Blob([bytes]).stream()}:null;},
    async put(key,body){objects.set(key,new Uint8Array(await new Response(body).arrayBuffer()));},async head(key){return objects.has(key)?{}:null;},async delete(key){objects.delete(key);}};
  const id=env.db.prepare(`INSERT INTO web_map_changelogs(game_id,version,title,released_at,sections,download_url,published,user_id,created_at,updated_at)
    VALUES('survival-chaos','1.59c','',1,'{}','',0,'102',1,1) RETURNING id`).get().id;
  const file=env.db.prepare(`INSERT INTO web_map_files(changelog_id,platform,r2_key,name,size,user_id,created_at,done_at)
    VALUES(?,'bot','original','Author.w3x',4,'102',1,1) RETURNING id`).get(id).id;
  objects.set('original',new Uint8Array([1,2,3,4]));
  const pairing=await (await admin(env,'/pairing',{},'owner')).json();
  assert.ok(pairing.code);
  assert.equal((await machine(env,'/pair',{code:pairing.code,token})).status,200);
  assert.equal((await machine(env,'/heartbeat',{map:'old.w3x',sha256:'b'.repeat(64),previous:{name:'previous.w3x',title:'previous',sha256:'c'.repeat(64),size:10}})).status,200);
  return {env,file,id,pairing};
}
test('only admins select bot files; public downloads and drafts remain independent',async t=>{
  const {env,file,id}=await setup(t);
  assert.equal((await admin(env,'',null,'alice')).status,403);
  assert.equal((await admin(env,'',null,'moderator')).status,403);
  const list=await (await admin(env,'')).json();
  assert.equal(list.files[0].id,file);assert.equal(list.online,true);
  assert.equal((await admin(env,'/apply',{file_id:file,revision:0,mode:'empty',confirm:true},'moderator')).status,403);
  const cross=await call(env,'/admin/host-bot/apply',{user:'admin',method:'POST',originHeader:'https://evil.example',body:{file_id:file,revision:0,mode:'empty',confirm:true}});
  assert.equal(cross.status,403);
  const selected=await (await admin(env,'/apply',{file_id:file,revision:0,mode:'empty',confirm:true})).json();
  assert.equal(selected.job.state,'queued');assert.equal(selected.job.restore_local,false);
  assert.equal(env.db.prepare('SELECT published FROM web_map_changelogs WHERE id=?').get(id).published,0);
  assert.equal(selected.job.sha256,createHash('sha256').update(new Uint8Array([1,2,3,4])).digest('hex'));
  env.REPLAYS.objects.delete('original'); // replacing/deleting the public file cannot replace a queued map.
  const current=await (await machine(env,'/next')).json();assert.equal(current.job.id,selected.job.id);
  assert.equal((await machine(env,`/jobs/${current.job.id}/report`,{state:'downloading'})).status,200);
  const download=await machine(env,`/jobs/${current.job.id}/file`);assert.equal(download.status,200);
  assert.deepEqual([...new Uint8Array(await download.arrayBuffer())],[1,2,3,4]);
});
test('pairing is owner-only, one-time, expires, and does not accept collector tokens',async t=>{
  const {env,pairing}=await setup(t);
  assert.equal((await admin(env,'/pairing',{},'admin')).status,403);
  assert.equal((await machine(env,'/pair',{code:pairing.code,token})).status,200); // Lost exchange response.
  assert.equal((await machine(env,'/pair',{code:pairing.code,token:'d'.repeat(64)})).status,403);
  assert.equal((await machine(env,'/next',undefined,'d'.repeat(64))).status,401);
  const code=await (await admin(env,'/pairing',{},'owner')).json();
  env.db.prepare('UPDATE host_bots SET pairing_until=0').run();
  assert.equal((await machine(env,'/pair',{code:code.code,token:'d'.repeat(64)})).status,403);
  const row=env.db.prepare('SELECT * FROM host_bots').get();assert.notEqual(row.token_hash,token);assert.equal(row.pairing_hash.length,64);
});
test('concurrent requests, stale revisions, stale agents and non-bot files cannot switch the host',async t=>{
  const {env,file}=await setup(t);
  const body={file_id:file,revision:0,mode:'immediate',confirm:true};
  const responses=await Promise.all([admin(env,'/apply',body),admin(env,'/apply',body)]);
  assert.deepEqual(responses.map(r=>r.status).sort(),[200,409]);
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM host_bot_map_jobs').get().n,1);
  assert.equal((await admin(env,'/apply',body)).status,409);
  assert.equal((await admin(env,'/cancel',{revision:0})).status,409);
  assert.equal((await (await machine(env,'/next')).json()).job.state,'queued');
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='host_bot.apply'").get().n,1);
  await admin(env,'/cancel',{revision:1});
  env.db.prepare("UPDATE web_map_files SET platform='bnet' WHERE id=?").run(file);
  assert.equal((await admin(env,'/apply',{...body,revision:1})).status,404);
  env.db.prepare('UPDATE host_bots SET seen_at=1').run();
  assert.equal((await admin(env,'/apply',{...body,revision:1})).status,409);
});
test('state reports are ordered, cancellation races abort before applying, terminal retries are idempotent',async t=>{
  const {env,file}=await setup(t);
  let {job}=await (await admin(env,'/apply',{file_id:file,revision:0,mode:'empty',confirm:true})).json();
  const report=state=>machine(env,`/jobs/${job.id}/report`,{state});
  assert.equal((await report('succeeded')).status,409);
  assert.equal((await report('downloading')).status,200);
  assert.equal((await report('waiting')).status,200);
  assert.equal((await admin(env,'/cancel',{revision:1})).status,200);
  assert.equal((await report('applying')).status,409);
  assert.equal((await machine(env,`/jobs/${job.id}/file`)).status,409);
  ({job}=await (await admin(env,'/rollback',{revision:1,mode:'immediate',confirm:true})).json());
  assert.equal(job.restore_local,true);assert.equal(job.sha256,'c'.repeat(64));
  const cancelled=env.db.prepare("SELECT id FROM host_bot_map_jobs WHERE state='cancelled'").get();
  assert.equal((await machine(env,`/jobs/${cancelled.id}/report`,{state:'failed'})).status,200,'cancelled cleanup cannot block a newer command');
  assert.equal(env.db.prepare('SELECT state FROM host_bot_map_jobs WHERE id=?').get(cancelled.id).state,'cancelled');
  for(const state of ['downloading','applying','verifying','rolling_back','rolled_back','rolled_back']) assert.equal((await report(state)).status,200,state);
  assert.equal((await report('succeeded')).status,409);
});
test('role revocation and a second selection during a slow copy cannot publish an obsolete job',async t=>{
  const {env,file}=await setup(t);
  const put=env.REPLAYS.put;
  env.REPLAYS.put=async(...args)=>{await put(...args);env.db.prepare("UPDATE web_users SET role=NULL WHERE id='102'").run();};
  const result=await admin(env,'/apply',{file_id:file,revision:0,mode:'empty',confirm:true});
  assert.equal(result.status,409);assert.equal(env.db.prepare('SELECT COUNT(*) n FROM host_bot_map_jobs').get().n,0);
  assert.equal(env.REPLAYS.objects.size,1);
});
