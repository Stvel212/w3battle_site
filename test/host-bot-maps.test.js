import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {environment} from './helpers.js';
import {digest} from '../src/http.js';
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
  const row=env.db.prepare("SELECT * FROM host_bots WHERE id='bot1'").get();assert.notEqual(row.token_hash,token);assert.equal(row.pairing_hash.length,64);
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

const secondKey='b'.repeat(64);
const second=(env,path,body,key=secondKey)=>call(env,'/v1/host-bots/bot2'+path,{method:body?'POST':'GET',body,headers:{Authorization:'Bearer '+key}});
const ownerCode=async(env,path='/bot2')=>(await admin(env,path+'/pairing',{},'owner')).json();
async function pairedHosts(t){
  const data=await setup(t),{env}=data;
  const pairing=await ownerCode(env);
  assert.equal(pairing.bot,'bot2');
  assert.equal((await second(env,'/pair',{code:pairing.code,token:secondKey})).status,200);
  assert.equal((await second(env,'/heartbeat',{map:'second.w3x'})).status,200);
  return data;
}
function setHeader(env,title,name='Upload.w3x'){
  const bytes=new Uint8Array(1024),encoder=new TextEncoder();
  bytes.set(encoder.encode('HM3W'));
  bytes.set(encoder.encode(title),8);
  env.db.prepare("UPDATE web_map_files SET name=?,size=? WHERE r2_key='original'").run(name,bytes.length);
  env.REPLAYS.objects.set('original',bytes);
}
test('0118 preserves a paired BOT1 and attributes only legacy lobby events to BOT1',async t=>{
  const {db}=await environment(t,{through:'0117_punishment_pairs.sql'});
  db.exec(`UPDATE host_bots SET token_hash='legacy',revision=9,seen_at=42,moderation_seen_at=43,report='{"humans":3}';
    INSERT INTO web_users(id,battletag,created_at,seen_at) VALUES('100','Admin#100',1,1);
    INSERT INTO web_game_ban_events(id,game_id,target,action,reason,actor_id,source,request_hash,created_at)
    VALUES('1','survival-chaos','Player#100','unban','audit','100','lobby','h1',1),
          ('2','survival-chaos','Player#100','unban','audit','100','site','h2',2);`);
  db.exec(readFileSync(new URL('../migrations/0118_bot2_host.sql',import.meta.url),'utf8'));
  assert.deepEqual(db.prepare('SELECT id,token_hash,revision,seen_at,moderation_seen_at,report FROM host_bots ORDER BY id').all().map(Object.values),
    [['bot1','legacy',9,42,43,'{"humans":3}'],['bot2',null,0,null,null,'{}']]);
  assert.deepEqual(db.prepare('SELECT bot_id FROM web_game_ban_events ORDER BY id').all().map(row=>row.bot_id),['bot1',null]);
  assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(),[]);
});
test('BOT2 requires a separate owner pairing, a distinct agent key, and an unambiguous route',async t=>{
  const {env}=await setup(t);
  assert.equal((await admin(env,'/bot2',null,'moderator')).status,403);
  assert.equal((await admin(env,'/bot2/pairing',{})).status,403);
  assert.equal((await admin(env,'/bot2/apply',{},'moderator')).status,403);
  assert.equal((await admin(env,'/bot2/cancel',{},'alice')).status,403);
  assert.equal((await admin(env,'/pairing?bot=bot2',{},'owner')).status,400);
  assert.equal((await admin(env,'/apply',{bot_id:'bot2'})).status,400);
  for(const path of ['/bot20','/bot3','/bot1','/bot2/bot2','/bot2/pairing/']) {
    assert.ok((await admin(env,path,{},'owner')).status>=400,path);
  }
  const first=await ownerCode(env,''),other=await ownerCode(env);
  assert.equal(first.bot,'bot1');assert.notEqual(first.code,other.code);
  assert.equal((await second(env,'/pair',{code:first.code,token:secondKey})).status,403);
  assert.equal((await second(env,'/pair',{code:other.code,token},token)).status,403);
  const collector='d'.repeat(64);
  env.db.prepare("INSERT INTO ingestion_keys(id,token_hash) VALUES('collector-test',?)").run(await digest(collector));
  assert.equal((await second(env,'/pair',{code:other.code,token:collector},collector)).status,403);
  const exchange={code:other.code,token:secondKey};
  assert.equal((await second(env,'/pair',exchange)).status,200);
  assert.equal((await second(env,'/pair',exchange)).status,200);
  assert.equal((await second(env,'/pair',{...exchange,code:first.code})).status,403);
  for(const [path,body] of [['/next'],['/moderation'],['/heartbeat',{map:'wrong.w3x'}],['/jobs/'+crypto.randomUUID()+'/file']]){
    assert.equal((await second(env,path,body,token)).status,401);
    assert.equal((await machine(env,path,body,secondKey)).status,401);
  }
  const state=await (await admin(env,'/bot2')).json();
  assert.equal(state.bot,'bot2');assert.equal(state.paired,true);assert.equal(state.online,false);
  assert.deepEqual(state.report,{});assert.deepEqual(state.history,[]);
  assert.doesNotMatch(JSON.stringify(state),/token_hash|pairing_hash|paired_code_hash/);
  assert.equal((await (await admin(env,'')).json()).report.map,'old.w3x');
});
test('concurrent host commands use separate revision counters, queues, R2 keys, downloads, histories and audit targets',async t=>{
  const {env,file}=await pairedHosts(t);
  setHeader(env,'|cff00ff00Survival Chaos Reborn 1.59b_fix42 Ranked|r');
  env.db.exec("UPDATE web_map_changelogs SET version='Community release'");
  const body={file_id:file,revision:0,mode:'empty',confirm:true};
  const [a,b]=await Promise.all(['','/bot2'].map(async path=>(await admin(env,path+'/apply',body)).json()));
  assert.deepEqual([a.bot,a.job.revision,b.bot,b.job.revision],['bot1',1,'bot2',1]);
  assert.notEqual(a.job.id,b.job.id);
  assert.equal((await (await machine(env,'/next')).json()).job.id,a.job.id);
  assert.equal((await (await second(env,'/next')).json()).job.id,b.job.id);
  for(const [client,other,host,job] of [[machine,second,'bot1',a.job],[second,machine,'bot2',b.job]]){
    const path='/jobs/'+job.id;
    assert.ok(env.REPLAYS.objects.has('host-bot-maps/'+host+'/'+job.id+'.w3x'));
    assert.equal((await client(env,path+'/report',{state:'downloading'})).status,200);
    assert.equal((await other(env,path+'/report',{state:'failed'})).status,404);
    assert.equal((await other(env,path+'/file')).status,404);
    assert.equal((await client(env,path+'/file')).status,200);
  }
  assert.equal((await admin(env,'/bot2/cancel',{revision:1})).status,200);
  assert.equal((await admin(env,'/bot2/cancel',{revision:1})).status,409);
  assert.equal((await admin(env,'/pairing',{},'owner')).status,409);
  const one=await (await admin(env,'')).json(),two=await (await admin(env,'/bot2')).json();
  assert.deepEqual(one.history.map(x=>[x.id,x.state]),[[a.job.id,'downloading']]);
  assert.deepEqual(two.history.map(x=>[x.id,x.state]),[[b.job.id,'cancelled']]);
  assert.deepEqual(env.db.prepare("SELECT action,target FROM web_audit WHERE action LIKE 'host_bot.%' ORDER BY action,target").all().map(Object.values),
    [['host_bot.apply','bot1'],['host_bot.apply','bot2'],['host_bot.cancel','bot2'],['host_bot.pairing','bot1'],['host_bot.pairing','bot2']]);
});
test('BOT2 inspects the actual header, including fragmented streams, before queuing a map or rollback',async t=>{
  const {env,file}=await pairedHosts(t);
  const body={file_id:file,revision:0,mode:'empty',confirm:true};
  const apply=async()=>admin(env,'/bot2/apply',body);
  assert.equal((await (await apply()).json()).error,'incompatible_map');
  const title='Survival Chaos Reborn 1.59c Ranked';
  setHeader(env,title,'bad.w3m');
  assert.deepEqual((await (await admin(env,'/bot2')).json()).files,[]);
  assert.equal((await (await apply()).json()).error,'incompatible_map');
  env.REPLAYS.get=async key=>{
    const data=env.REPLAYS.objects.get(key);
    return {size:data.length,body:new ReadableStream({start(controller){
      for(let offset=0;offset<data.length;offset+=31)controller.enqueue(data.slice(offset,offset+31));
      controller.close();
    }})};
  };
  for(const version of ['1.58','1.59b_fix1234','1.59c_fix1','1.59d']){
    setHeader(env,'Survival Chaos Reborn '+version+' Ranked','Survival_Chaos_Reborn_1_59c_Ranked.w3x');
    assert.equal((await (await apply()).json()).error,'incompatible_map');
  }
  assert.equal(env.REPLAYS.objects.size,1);
  assert.equal((await (await second(env,'/next')).json()).job,null);
  const report=async title=>{
    const previous={name:'previous.w3x',title,sha256:'c'.repeat(64),size:1024};
    assert.equal((await second(env,'/heartbeat',{previous})).status,200);
    return (await (await admin(env,'/bot2')).json()).report.previous.compatible;
  };
  assert.equal(await report('Survival Chaos Reborn 1.58 Ranked'),false);
  assert.equal((await (await admin(env,'/bot2/rollback',body)).json()).error,'incompatible_previous_map');
  assert.equal(await report('Survival Chaos Reborn 1.59b Ranked'),true);
  assert.equal((await (await admin(env,'/bot2/rollback',body)).json()).job.restore_local,true);
  assert.equal((await admin(env,'/bot2/cancel',{revision:1})).status,200);
  setHeader(env,title);
  body.revision=1;
  assert.equal((await apply()).status,200);
  assert.equal((await (await admin(env,'')).json()).revision,0);
});
