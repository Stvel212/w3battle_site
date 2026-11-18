import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fixture,webRequest} from './web-auth-helpers.js';
import {webRoute} from '../src/web-router.js';
import {ApiError,json} from '../src/http.js';
import {WinterDrop,dropRandom,dropRank,DROP_MAX_FRAMES} from '../src/winter-drop-engine.js';
async function call(env,path,user,body,now=Date.now(),extra={}){const req=webRequest('/winter-drop/'+path,{user,...(body?{method:'POST',body}:{}),...extra});const clock=Date.now;Date.now=()=>now;try{return await webRoute(req,env,env.DB,new URL(req.url));}catch(e){if(e instanceof ApiError)return json({error:e.message},e.status);throw e;}finally{Date.now=clock;}}
function replay(seed,catchGifts=false){const game=new WinterDrop(960,420,dropRandom(seed));game.start();const moves=[];while(game.mode==='playing'&&moves.length<DROP_MAX_FRAMES){const item=game.items.filter(i=>i.type!=='bomb').sort((a,b)=>b.y-a.y)[0];const x=catchGifts&&item?Math.round(item.x):0;moves.push(x);game.move(x);game.step(1/60);}return {moves,caught:game.caught};}
test('winter drop is private including stats, start and finish; mutations require same origin',async t=>{const env=await fixture(t);for(const [path,body] of [['stats',null],['start',{}],['finish',{}]])assert.equal((await call(env,path,undefined,body)).status,401);assert.equal((await call(env,'start','alice',{},Date.now(),{originHeader:'https://evil.example'})).status,403);});
test('server calculates gifts, shares record and recent games, keeps personal best, ignores forged names and points',async t=>{
 const env=await fixture(t),now=Date.now();
 const first=await(await call(env,'start','alice',{},now)).json(),a=replay(first.seed,true);
 const saved=await call(env,'finish','alice',{id:first.id,moves:a.moves,score:999999,caught:999999,by:'owner#1234'},now+180001);assert.equal(saved.status,200);const one=await saved.json();assert.equal(one.record.caught,a.caught);assert.equal(one.record.by,'alice#1234');assert.equal(one.personal.caught,a.caught);
 const second=await(await call(env,'start','bob',{},now+180010)).json(),b=replay(second.seed);
 assert.equal((await call(env,'finish','bob',{id:second.id,moves:b.moves},now+360020)).status,200);
 const shared=await(await call(env,'stats','bob')).json();assert.equal(shared.personal.by,'bob#1234');assert.equal(shared.personal.caught,b.caught);assert.equal(shared.record.caught,Math.max(a.caught,b.caught));assert.deepEqual(shared.recent.map(r=>r.by),['bob#1234','alice#1234']);
 const duplicate=await call(env,'finish','alice',{id:first.id,moves:a.moves},now+360030);assert.equal(duplicate.status,200);assert.equal((await duplicate.json()).recent.length,2);
 assert.equal((await call(env,'finish','bob',{id:first.id,moves:a.moves},now+360040)).status,404);
});
test('recent games roll over at five while older records remain available',async t=>{
 const env=await fixture(t),add=env.db.prepare("INSERT INTO web_winter_drop_runs(id,game_id,user_id,version,seed,started_at,expires_at,finished_at,caught) VALUES(?,'survival-chaos','104',1,1,0,99999,?,?)");
 for(let i=0;i<6;i++)add.run('recent-'+i,1000+i,i===0?150:i);
 const before=await(await call(env,'stats','alice')).json();
 assert.deepEqual(before.recent.map(r=>r.id),['recent-5','recent-4','recent-3','recent-2','recent-1']);
 add.run('recent-6',1006,6);
 const after=await(await call(env,'stats','alice')).json();
 assert.deepEqual(after.recent.map(r=>r.id),['recent-6','recent-5','recent-4','recent-3','recent-2']);
 assert.equal(after.record.caught,150);assert.equal(after.personal.caught,150);
 assert.equal(env.db.prepare('SELECT count(*) AS n FROM web_winter_drop_runs').get().n,7);
});

test('rejects malformed, accelerated, incomplete, expired and changed replay submissions',async t=>{
 const env=await fixture(t),now=Date.now(),run=await(await call(env,'start','alice',{},now)).json(),r=replay(run.seed);
 for(const moves of [[],[null],[-1],[961],[1.5],Array(DROP_MAX_FRAMES+1).fill(0)])assert.equal((await call(env,'finish','alice',{id:run.id,moves},now+180000)).status,400);
 assert.equal((await call(env,'finish','alice',{id:run.id,moves:r.moves},now)).status,400);
 assert.equal((await call(env,'finish','alice',{id:run.id,moves:[0]},now+1000)).status,400);
 assert.equal((await call(env,'finish','alice',{id:run.id,moves:r.moves},now+3600001)).status,410);
 assert.equal((await call(env,'finish','alice',{id:run.id,moves:r.moves},now+180000)).status,200);
 assert.equal((await call(env,'finish','alice',{id:run.id,moves:r.moves.map((v,i)=>i===0?1:v)},now+180001)).status,409);
});
test('rank thresholds use gifts caught in one game; ordinary and golden each count one',()=>{
 for(const [n,rank] of [[0,'Bronze'],[10,'Silver'],[25,'Gold'],[50,'Platinum'],[75,'Diamond'],[99,'Diamond'],[100,'Adept'],[125,'Master'],[149,'Master'],[150,'Grand Master']])assert.equal(dropRank(n),rank);
 const g=new WinterDrop();g.start();g.spawnIn=99;for(const type of ['gift','gold']){g.items.push({type,x:g.x,y:364,speed:100,turn:0});g.step(.02);}assert.equal(g.caught,2);
});
test('browser and server use the identical replay engine',async()=>{
 const engine=(await readFile(new URL('../src/winter-drop-engine.js',import.meta.url),'utf8')).replaceAll('export ','').trim();
 const client=await readFile(new URL('../web/modules/49-winter-drop.js',import.meta.url),'utf8');
 assert.equal(client.slice(client.indexOf('const DROP_VERSION'),client.indexOf(' const copy=')).trim(),engine);
 assert.equal(client.includes('localStorage'),false);
});
