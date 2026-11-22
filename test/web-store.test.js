import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fixture,webRequest} from './web-auth-helpers.js';
import {webRoute} from '../src/web-router.js';
import {ApiError} from '../src/http.js';
import {backfillStoreTranslations} from '../src/web-store-translations.js';

async function call(env,path,user,body,extra={}){
 // The catalog is for admins while the store is under construction.
 if(user===undefined&&(path.startsWith('/store/catalog')||path.startsWith('/store/item')))user='admin';
 const req=webRequest(path,{user,...(body===undefined?{}:{method:'POST',body}),...extra});
 try{return await webRoute(req,env,env.DB,new URL(req.url));}catch(e){if(e instanceof ApiError)return Response.json({error:e.message},{status:e.status});throw e;}
}
const service=(overrides={})=>({id:crypto.randomUUID(),title:'VIP',category:'Privileges',description:'A community service',features:['First benefit','Second benefit'],icon:'crown',color:'gold',days:30,published:true,sort_order:0,revision:0,...overrides});
const grant=s=>({id:crypto.randomUUID(),service_id:s.id,battletag:'alice#1234',days:30,note:'Internal staff note'});

test('model migration seeds one editable multilingual service for the existing owner',async t=>{
 const env=await fixture(t);
 env.db.prepare("UPDATE web_users SET battletag='Deadnoobs#21401' WHERE battletag='alice#1234'").run();
 const migration=readFileSync(new URL('../migrations/0089_store_models.sql',import.meta.url),'utf8');
 const seed=migration.slice(migration.indexOf('INSERT INTO web_store_services'));
 env.db.exec(seed);env.db.exec(seed);
 const item=env.db.prepare("SELECT * FROM web_store_services WHERE model_key='forsaken-paladin'").get();
 assert.ok(item);assert.equal(item.published,1);assert.equal(item.days,0);
 assert.equal(env.db.prepare('SELECT count(*) AS n FROM web_store_services').get().n,1);
 for(const locale of ['en','de','fr','uk','pl','pt-BR','sr','ko','zh']){
  const response=await(await call(env,'/store/item?id='+item.id+'&lang='+locale)).json();
  assert.equal(response.title,'Forsaken Paladin');assert.notEqual(response.category,item.category);
  assert.equal(response.features.length,3);assert.equal(response.model_key,'forsaken-paladin');
 }
});

test('installed 3D models are validated, editable and preserved in grants and older admin saves',async t=>{
 const env=await fixture(t),s=service({model_key:'forsaken-paladin'});
 assert.equal((await call(env,'/admin/store/save','alice',s)).status,403);
 assert.equal((await call(env,'/admin/store/save','admin',{...s,model_key:'https://evil.test/model.js'})).status,400);
 assert.equal((await call(env,'/admin/store/save','admin',s)).status,200);
 assert.equal((await(await call(env,'/store/item?id='+s.id)).json()).model_key,s.model_key);
 assert.equal((await(await call(env,'/store/catalog')).json()).items[0].model_key,s.model_key);
 const oldTab={...s,revision:1};delete oldTab.model_key;
 assert.equal((await call(env,'/admin/store/save','admin',oldTab)).status,200);
 assert.equal((await call(env,'/admin/store/grant','admin',grant(s))).status,200);
 assert.equal((await call(env,'/admin/store/save','admin',{...s,revision:2,model_key:''})).status,200);
 assert.equal((await(await call(env,'/store/mine','alice')).json()).items[0].model_key,'forsaken-paladin');
 assert.equal((await(await call(env,'/store/item?id='+s.id)).json()).model_key,'');
});

test('automatic translations are cached, searched and switched across catalog, detail and personal inventory',async t=>{
 const env=await fixture(t),calls=[];env.AI={run:async(model,input)=>{calls.push(input);assert.equal(model,'@cf/meta/m2m100-1.2b');return {translated_text:input.target_lang+':'+input.text};}};
 const s=service({title:'Тест',category:'Скины',description:'Тест',features:['Тест'],source_lang:'ru',auto_translate:true});
 assert.equal((await call(env,'/admin/store/save','admin',s)).status,200);
 assert.equal(calls.length,18,'two unique phrases across nine targets');
 let english=await(await call(env,'/store/catalog?lang=en&q=en%3A')).json();
 assert.equal(english.total,1);assert.equal(english.items[0].title,'en:Тест');assert.deepEqual(english.items[0].features,['en:Тест']);
 assert.equal(english.categories[0].label,'en:Скины');assert.equal(english.categories[0].category,'Скины');
 assert.equal('translations' in english.items[0],false);
 assert.equal((await(await call(env,'/store/item?id='+s.id+'&lang=ko')).json()).description,'ko:Тест');
 assert.equal((await(await call(env,'/store/catalog?lang=ru')).json()).items[0].title,'Тест');
 const admin=(await(await call(env,'/admin/store/catalog?lang=en','admin')).json()).items[0];
 assert.equal(admin.title,'Тест');assert.equal(Object.keys(admin.translations).length,9);
 assert.equal((await call(env,'/admin/store/save','admin',{...s,revision:1,translations:admin.translations})).status,200);assert.equal(calls.length,18);
 const edited=structuredClone(admin.translations);edited.en.title='Approved translation';
 assert.equal((await call(env,'/admin/store/save','admin',{...s,revision:2,translations:edited})).status,200);assert.equal(calls.length,18);
 await call(env,'/admin/store/grant','admin',grant(s));
 assert.equal((await(await call(env,'/store/mine?lang=en','alice')).json()).items[0].title,'Approved translation');
 assert.equal((await call(env,'/admin/store/save','admin',{...s,title:'Новый',revision:3,translations:edited})).status,200);
 assert.equal((await(await call(env,'/store/catalog?lang=en')).json()).items[0].title,'en:Новый');
 assert.equal((await(await call(env,'/store/mine?lang=en','alice')).json()).items[0].title,'Approved translation','existing grants keep their original description');
 assert.equal((await call(env,'/store/catalog?lang=bad')).status,400);
 assert.equal((await call(env,'/admin/store/save','admin',service({source_lang:'bad'}))).status,400);
 assert.equal((await call(env,'/admin/store/save','admin',service({translations:{en:{title:'x'.repeat(241)}}}))).status,400);
});

test('translation outage keeps the saved service unchanged and existing services can be backfilled',async t=>{
 const env=await fixture(t),s=service();await call(env,'/admin/store/save','admin',s);await call(env,'/admin/store/grant','admin',grant(s));
 assert.equal((await call(env,'/admin/store/save','admin',{...s,revision:1,title:'Unsaved',auto_translate:true})).status,503);
 assert.equal(env.db.prepare('SELECT title FROM web_store_services WHERE id=?').get(s.id).title,s.title);
 env.AI={run:async()=>{throw Error('Provider unavailable');}};
 assert.equal((await call(env,'/admin/store/save','admin',{...s,revision:1,auto_translate:true})).status,503);
 env.AI={run:async(model,{text,target_lang})=>({translated_text:target_lang+':'+text})};
 await backfillStoreTranslations(env.DB,env);
 assert.equal((await(await call(env,'/store/item?id='+s.id+'&lang=fr')).json()).title,'fr:VIP');
 assert.equal((await(await call(env,'/store/mine?lang=fr','alice')).json()).items[0].title,'fr:VIP');
 assert.equal(env.db.prepare('SELECT revision FROM web_store_services WHERE id=?').get(s.id).revision,2);
});

test('store images require admin uploads, stay private in drafts and survive in grant snapshots',async t=>{
 const env=await fixture(t),objects=new Map();
 env.REPLAYS={put:async(k,v)=>objects.set(k,v),get:async k=>objects.has(k)?{body:objects.get(k)}:null,delete:async k=>objects.delete(k)};
 const bytes=new Uint8Array(24);bytes.set(new TextEncoder().encode('RIFF'));new DataView(bytes.buffer).setUint32(4,16,true);bytes.set(new TextEncoder().encode('WEBPVP8 '),8);
 async function upload(user,data=bytes,origin='https://w3battle.net'){
  const base=webRequest('/admin/store/image',{user,method:'POST',originHeader:origin});
  const req=new Request(base,{body:data,headers:{...Object.fromEntries(base.headers),'Content-Type':'image/webp'}});
  try{return await webRoute(req,env,env.DB,new URL(req.url));}catch(e){if(e instanceof ApiError)return Response.json({error:e.message},{status:e.status});throw e;}
 }
 assert.equal((await upload('alice')).status,403);assert.equal((await upload()).status,401);
 assert.equal((await upload('admin',bytes,'https://evil.example')).status,403);
 assert.equal((await upload('admin',new Uint8Array(2097153))).status,413);
 assert.equal((await upload('admin',new TextEncoder().encode('<svg onload="alert(1)"/>'))).status,400);
 const uploaded=await upload('admin');assert.equal(uploaded.status,200);const {id}=await uploaded.json();
 const s=service({image_id:id,published:false});await call(env,'/admin/store/save','admin',s);
 assert.equal((await call(env,'/store/image?id='+id)).status,404);
 assert.equal((await call(env,'/store/image?id='+id,'admin')).headers.get('Content-Type'),'image/webp');
 assert.equal((await call(env,'/admin/store/save','admin',service({image_id:crypto.randomUUID()}))).status,400);
 await call(env,'/admin/store/save','admin',{...s,revision:1,published:true});
 assert.equal((await call(env,'/store/image?id='+id)).status,200);
 assert.equal((await(await call(env,'/store/catalog')).json()).items[0].image_id,id);
 await call(env,'/admin/store/grant','admin',grant(s));
 await call(env,'/admin/store/save','admin',{...s,image_id:'',revision:2});
 assert.equal((await call(env,'/store/image?id='+id)).status,404);
 assert.equal((await call(env,'/store/image?id='+id,'bob')).status,404);
 const mine=await(await call(env,'/store/mine','alice')).json();assert.equal(mine.items[0].image_id,id);
 assert.equal((await call(env,'/store/image?id='+id,'alice')).status,200);
});

test('store publishes only visible services, validates input and protects concurrent edits',async t=>{
 const env=await fixture(t),s=service({published:false});
 assert.equal((await call(env,'/admin/store/save','admin',s)).status,200);
 assert.equal((await(await call(env,'/store/catalog')).json()).total,0);
 assert.equal((await call(env,'/store/item?id='+s.id)).status,404);
 assert.equal((await(await call(env,'/admin/store/catalog','owner')).json()).total,1);
 const published={...s,revision:1,published:true};
 assert.equal((await call(env,'/admin/store/save','admin',published)).status,200);
 assert.equal((await call(env,'/admin/store/save','admin',published)).status,409);
 const catalog=await(await call(env,'/store/catalog')).json();assert.equal(catalog.total,1);assert.equal(catalog.items[0].published,true);
 assert.equal((await(await call(env,'/store/catalog?q=%25')).json()).total,0);
 assert.equal((await(await call(env,'/store/catalog?category=Other')).json()).total,0);
 assert.equal(env.db.prepare("SELECT count(*) n FROM web_audit WHERE action LIKE 'store.%'").get().n,2);
 for(const change of [{days:-1},{days:3651},{published:'true'},{icon:'<svg>'},{color:'url(x)'},{features:['x'.repeat(161)]},{features:Array(13).fill('a')},{title:' '},{sort_order:0.5}])
  assert.equal((await call(env,'/admin/store/save','admin',service(change))).status,400,JSON.stringify(change));
 assert.equal((await call(env,'/admin/store/save','admin',null)).status,400);
});

test('only current admins and owners can manage services or grants and all writes require same origin',async t=>{
 const env=await fixture(t),s=service();
 for(const user of [undefined,'alice','moderator']){
  assert.equal((await call(env,'/admin/store/catalog',user)).status,user?403:401);
  assert.equal((await call(env,'/admin/store/save',user,s)).status,user?403:401);
  assert.equal((await call(env,'/admin/store/grants',user)).status,user?403:401);
  assert.equal((await call(env,'/admin/store/grant',user,grant(s))).status,user?403:401);
  assert.equal((await call(env,'/admin/store/revoke',user,{id:crypto.randomUUID(),reason:'test'})).status,user?403:401);
 }
 assert.equal((await call(env,'/admin/store/save','owner',s,{originHeader:'https://evil.example'})).status,403);
 assert.equal((await call(env,'/store/catalog','alice',s)).status,403);
 env.db.prepare("UPDATE web_users SET role=NULL WHERE id='102'").run();
 assert.equal((await call(env,'/admin/store/save','admin',s)).status,403);
});

test('grant is idempotent, snapshots service details, prevents duplicate active grants and keeps inventories private',async t=>{
 const env=await fixture(t),s=service(),g=grant(s);
 await call(env,'/admin/store/save','admin',s);
 assert.equal((await call(env,'/admin/store/grant','admin',g)).status,200);
 assert.equal((await(await call(env,'/admin/store/grant','admin',g)).json()).replayed,true);
 assert.equal((await call(env,'/admin/store/grant','admin',grant(s))).status,409);
 assert.equal((await call(env,'/admin/store/grant','admin',{...g,days:0})).status,409);
 assert.equal((await call(env,'/admin/store/grant','admin',{...grant(s),battletag:'absent#1234'})).status,404);
 await call(env,'/admin/store/save','admin',{...s,title:'Changed',revision:1,published:false});
 const inventory=await(await call(env,'/store/mine?tag=bob%231234','alice')).json();
 assert.equal(inventory.total,1);assert.equal(inventory.items[0].title,'VIP');assert.equal(inventory.items[0].status,'active');
 assert.ok(inventory.items[0].expires_at>inventory.now);assert.deepEqual(inventory.items[0].features,s.features);
 assert.equal('note' in inventory.items[0],false);assert.equal('user_id' in inventory.items[0],false);assert.equal('granted_by' in inventory.items[0],false);
 assert.equal((await(await call(env,'/store/mine?tag=alice%231234','bob')).json()).total,0);
 assert.equal((await call(env,'/store/mine')).status,401);
 assert.equal((await(await call(env,'/admin/store/grants?q=alice','owner')).json()).items[0].note,g.note);
 assert.equal(env.db.prepare("SELECT count(*) n FROM web_audit WHERE action='store.grant'").get().n,1);
 assert.equal((await call(env,'/admin/store/grant','admin',{...grant(s),battletag:'bob#1234'})).status,404);
});

test('permanent services, revocation and expiry preserve history and allow a subsequent grant',async t=>{
 const env=await fixture(t),s=service(),g={...grant(s),days:0};await call(env,'/admin/store/save','admin',s);
 await call(env,'/admin/store/grant','owner',g);
 let mine=await(await call(env,'/store/mine','alice')).json();assert.equal(mine.items[0].expires_at,null);
 assert.equal((await call(env,'/admin/store/revoke','owner',{id:g.id,reason:''})).status,400);
 assert.equal((await call(env,'/admin/store/revoke','owner',{id:g.id,reason:'Finished'})).status,200);
 assert.equal((await call(env,'/admin/store/revoke','owner',{id:g.id,reason:'Again'})).status,409);
 assert.equal((await(await call(env,'/store/mine','alice')).json()).items[0].status,'revoked');
 const next=grant(s);assert.equal((await call(env,'/admin/store/grant','admin',next)).status,200);
 env.db.prepare('UPDATE web_store_grants SET expires_at=1 WHERE id=?').run(next.id);
 assert.equal((await(await call(env,'/store/mine','alice')).json()).items.find(i=>i.id===next.id).status,'expired');
 assert.equal((await call(env,'/admin/store/grant','admin',grant(s))).status,200);
 assert.equal((await(await call(env,'/store/mine','alice')).json()).total,3);
 assert.equal(env.db.prepare("SELECT count(*) n FROM web_audit WHERE action='store.revoke'").get().n,1);
});

test('catalog pagination is deterministic and hidden records never enter public categories',async t=>{
 const env=await fixture(t);
 for(let i=0;i<26;i++)assert.equal((await call(env,'/admin/store/save','admin',service({title:'Service '+String(i).padStart(2,'0'),published:i!==25,category:i===25?'Hidden':'Public'}))).status,200);
 const first=await(await call(env,'/store/catalog')).json(),second=await(await call(env,'/store/catalog?page=2')).json();
 assert.equal(first.items.length,24);assert.equal(second.items.length,1);assert.equal(first.pages,2);
 assert.equal(new Set([...first.items,...second.items].map(i=>i.id)).size,25);
 assert.deepEqual(first.categories,[{category:'Public',total:25}]);
 assert.equal((await call(env,'/store/catalog?page=0')).status,400);
});

test('while the store is under construction its catalog is for admins only',async t=>{
 const env=await fixture(t),s=service();
 assert.equal((await call(env,'/admin/store/save','admin',s)).status,200);
 for(const user of [null,'alice','moderator']){
  const want=user?403:401;
  const req=p=>{const r=webRequest(p,user?{user}:{});return webRoute(r,env,env.DB,new URL(r.url)).then(x=>x.status,e=>e.status);};
  assert.equal(await req('/store/catalog'),want,String(user));
  assert.equal(await req('/store/item?id='+s.id),want,String(user));
 }
 assert.equal((await call(env,'/store/catalog','owner')).status,200);
});
