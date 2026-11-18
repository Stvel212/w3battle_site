import test from 'node:test';
import assert from 'node:assert/strict';
import {fixture,webRequest} from './web-auth-helpers.js';
import {webRoute} from '../src/web-router.js';
import {communityRoute,treeSeason} from '../src/web-community.js';
import {ApiError,json} from '../src/http.js';
async function call(env,path,user,body,extra={}) {
  const req=webRequest('/community/'+path,{user,...(body===undefined?{}:{method:'POST',body}),...extra});
  try{return await webRoute(req,env,env.DB,new URL(req.url));}catch(e){if(e instanceof ApiError)return json({error:e.message},e.status);throw e;}
}
test('member directory contains only registered users, searches literal names and paginates',async t=>{
  const env=await fixture(t);
  for(let i=0;i<62;i++)env.db.prepare('INSERT INTO web_users(id,battletag,created_at,seen_at) VALUES(?,?,0,0)').run('user'+i,'Player'+String(i).padStart(2,'0')+'#123');
  const first=await(await call(env,'members?q=player')).json();assert.equal(first.total,62);assert.equal(first.items.length,30);
  const second=await(await call(env,'members?q=player&after='+encodeURIComponent(first.next))).json();
  const third=await(await call(env,'members?q=player&after='+encodeURIComponent(second.next))).json();
  assert.equal(new Set([...first.items,...second.items,...third.items].map(x=>x.tag)).size,62);assert.equal(third.next,null);
  assert.equal((await(await call(env,'members?q=%25')).json()).total,0);
  assert.equal((await(await call(env,'members?q=%27%20OR%201%3D1')).json()).total,0);
  assert.deepEqual(Object.keys(first.items[0]).sort(),['joined','relation','role','tag']);
  assert.equal((await call(env,'members?q='+'a'.repeat(81))).status,400);
});
test('directory exposes viewer friendship status without leaking account identifiers',async t=>{
  const env=await fixture(t);env.db.prepare("INSERT INTO web_profile_friends(low_id,high_id,sender_id,created_at) VALUES('104','105','105',0)").run();
  const mine=await(await call(env,'members','alice')).json();
  assert.equal(mine.items.find(x=>x.tag==='alice#1234').relation,'self');assert.equal(mine.items.find(x=>x.tag==='bob#1234').relation,'incoming');
  const guest=await(await call(env,'members')).json();assert.ok(guest.items.every(x=>x.relation==='none'));
  assert.equal(guest.items.find(x=>x.tag==='owner#1234').role,'owner');
  env.WEB_ADDITIONAL_OWNER_BNET_IDS='102';
  const owners=await(await call(env,'members?page=1&role=owner')).json();
  assert.equal(owners.total,2);assert.ok(owners.items.every(x=>x.role==='owner'&&x.badge==='owner'));
});
test('Stvel precedes Deadnoobs among owners without changing roles or promoting a namesake',async t=>{
  const env=await fixture(t);
  env.WEB_ADDITIONAL_OWNER_BNET_IDS='102';
  env.db.prepare('UPDATE web_users SET battletag=? WHERE id=?').run('Stvel#2381','101');
  env.db.prepare('UPDATE web_users SET battletag=? WHERE id=?').run('Deadnoobs#21401','102');
  env.db.prepare('UPDATE web_users SET battletag=? WHERE id=?').run('Stvel#9999','104');
  for(const query of ['members?page=1','members?page=1&role=owner','members?page=1&role=staff']){
    const data=await(await call(env,query)).json();
    assert.deepEqual(data.items.slice(0,2).map(x=>[x.tag,x.role]),[['Stvel#2381','owner'],['Deadnoobs#21401','owner']]);
  }
  const ordinary=await(await call(env,'members?page=1&role=member&q=Stvel')).json();
  assert.equal(ordinary.items[0].tag,'Stvel#9999');assert.equal(ordinary.items[0].role,null);
});
const toy={shape:'star',color:'gold',wish:'Счастья в новом году!'};
test('tree supports all six decorations, blank wishes, durable positions and safe placement bounds',async t=>{
 const env=await fixture(t);
 for(const shape of ['ball','star','bell','icicle','candy','gift']){
  assert.equal((await call(env,'tree','alice',{shape,color:'silver',wish:'',x:50,y:55})).status,200);
  const saved=await(await call(env,'tree','alice')).json();assert.equal(saved.total,1);assert.equal(saved.mine.shape,shape);assert.equal(saved.mine.color,'silver');assert.equal(saved.mine.wish,'');assert.equal(saved.mine.x,50);assert.equal(saved.mine.y,55);
 }
 for(const position of [{x:0,y:20},{x:50,y:99},{x:50},{x:null,y:55},{x:'50',y:55}])assert.equal((await call(env,'tree','bob',{...toy,...position})).status,400);
 assert.equal((await call(env,'tree','bob',{...toy,x:57,y:70})).status,200);
 const guest=await(await call(env,'tree')).json();assert.equal(guest.ornaments.find(x=>x.tag==='bob#1234').x,57);
});
test('Pikachu ornaments persist and can be replaced without losing their position',async t=>{
  const env=await fixture(t);
  assert.equal((await call(env,'tree','alice',{shape:'pikachu',color:'gold',wish:'Пика!',x:50,y:60})).status,200);
  const mine=await(await call(env,'tree','alice')).json();
  assert.equal(mine.mine.shape,'pikachu');assert.equal(mine.mine.wish,'Пика!');
  const guest=await(await call(env,'tree')).json();
  assert.equal(guest.items[0].shape,'pikachu');assert.equal(guest.ornaments[0].shape,'pikachu');
  assert.equal((await call(env,'tree','alice',{shape:'star',color:'blue',wish:''})).status,200);
  const replaced=await(await call(env,'tree','alice')).json();
  assert.equal(replaced.total,1);assert.equal(replaced.mine.shape,'star');assert.equal(replaced.mine.x,50);assert.equal(replaced.mine.y,60);
});

test('numbered member pages prioritize every privileged role and filter before pagination',async t=>{
  const env=await fixture(t);
  env.db.prepare("UPDATE web_users SET balance_role='developer' WHERE id='104'").run();
  env.db.prepare("UPDATE web_users SET lobby_admin=1 WHERE id='105'").run();
  for(let i=0;i<25;i++)env.db.prepare('INSERT INTO web_users(id,battletag,created_at,seen_at,balance_role) VALUES(?,?,0,0,?)').run('m'+i,'AAA'+i+'#123',i===0?'helper':null);
  const first=await(await call(env,'members?page=1')).json();
  assert.equal(first.pages,3);assert.equal(first.items.length,12);
  assert.deepEqual(first.items.slice(0,6).map(x=>x.badge),['owner','admin','moderator','developer','lobby','helper']);
  const second=await(await call(env,'members?page=2')).json();assert.equal(new Set([...first.items,...second.items].map(x=>x.tag)).size,24);
  const team=await(await call(env,'members?page=1&role=staff')).json();assert.equal(team.total,6);
  const members=await(await call(env,'members?page=1&role=member')).json();assert.equal(members.total,24);assert.ok(members.items.every(x=>x.badge==='member'));
  assert.equal((await(await call(env,'members?page=1&role=owner')).json()).items[0].tag,'owner#1234');
  assert.equal((await(await call(env,'members?page=1&role=staff&q=alice')).json()).total,1);
  assert.equal((await call(env,'members?page=0')).status,400);assert.equal((await call(env,'members?role=invalid')).status,400);
  env.db.prepare("UPDATE web_users SET lobby_admin=1 WHERE id IN ('m1','m2','m3','m4','m5','m6','m7')").run();
  const expanded=await(await call(env,'members?page=1')).json();assert.equal(expanded.items.length,16);assert.equal(expanded.items.filter(x=>x.badge!=='member').length,13);
  const following=await(await call(env,'members?page=2')).json();assert.equal(new Set([...expanded.items,...following.items].map(x=>x.tag)).size,30);
});
test('tree saves one ornament per authenticated account and preserves edits across sessions',async t=>{
  const env=await fixture(t);
  assert.equal((await call(env,'tree',undefined,toy)).status,401);
  assert.equal((await call(env,'tree','alice',toy,{originHeader:'https://other.example'})).status,403);
  assert.equal((await call(env,'tree','alice',{...toy,user_id:'105',season:3000})).status,200);
  const own=await(await call(env,'tree','alice')).json();assert.equal(own.total,1);assert.equal(own.items[0].tag,'alice#1234');assert.equal(own.mine.wish,toy.wish);
  assert.equal((await(await call(env,'tree','bob')).json()).mine,null);
  await call(env,'tree','alice',{...toy,shape:'heart',wish:'<script>literal text</script>'});
  const edited=await(await call(env,'tree')).json();assert.equal(edited.total,1);assert.equal(edited.items[0].id,own.mine.id);assert.equal(edited.items[0].shape,'heart');assert.equal(edited.mine,null);
  assert.equal((await call(env,'tree-delete','bob',{id:own.mine.id})).status,403);
  assert.equal((await call(env,'tree-delete','moderator',{id:own.mine.id})).status,200);
  assert.equal((await(await call(env,'tree')).json()).total,0);
});
test('tree validates payloads, respects muted accounts, and closes on Moscow New Year',async t=>{
  const env=await fixture(t);
  for(const bad of [{...toy,wish:'x'.repeat(61)},{...toy,color:'url(x)'},{...toy,shape:'<img>'}])assert.equal((await call(env,'tree','alice',bad)).status,400);
  env.db.prepare("UPDATE web_users SET mute_until=? WHERE id='104'").run(Date.now()+60000);assert.equal((await call(env,'tree','alice',toy)).status,403);
  const closes=Date.parse('2026-12-31T21:00:00Z');assert.deepEqual(treeSeason(closes-1),{year:2026,closes,open:true});assert.equal(treeSeason(closes).open,false);assert.equal(treeSeason(Date.parse('2027-01-10')).year,2026);
  const request=webRequest('/community/tree',{user:'bob',method:'POST',body:toy});
  await assert.rejects(communityRoute({request,url:new URL(request.url),db:env.DB,env,user:{id:'105'},now:closes}),e=>e.status===409);
});
test('tree wishes paginate without duplicates and do not expose session or moderation fields',async t=>{
  const env=await fixture(t),year=treeSeason(Date.now()).year;
  for(let i=0;i<33;i++){env.db.prepare('INSERT INTO web_users(id,battletag,created_at,seen_at) VALUES(?,?,0,0)').run('u'+i,'User'+i+'#123');env.db.prepare('INSERT INTO web_tree_ornaments(season,user_id,shape,color,wish,created_at) VALUES(?,?,?,?,?,?)').run(year,'u'+i,'ball','red','Wish '+i,i);}
  const first=await(await call(env,'tree')).json(),last=await(await call(env,'tree?before='+first.next)).json();
  assert.equal(first.total,33);assert.equal(first.items.length,30);assert.equal(last.items.length,3);assert.equal(last.next,null);assert.equal(new Set([...first.items,...last.items].map(x=>x.id)).size,33);
  assert.deepEqual(Object.keys(first.items[0]).sort(),['at','color','id','shape','tag','wish','x','y']);
});
