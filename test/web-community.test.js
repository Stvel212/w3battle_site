import test from 'node:test';
import assert from 'node:assert/strict';
import {fixture,webRequest} from './web-auth-helpers.js';
import {edgeCache} from './helpers.js';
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
// The tree takes ornaments from November to New Year's Eve: its tests run on a day of December, whatever today is.
function december(t){const real=Date.now;let now=Date.UTC(2026,11,10,12);Date.now=()=>now;t.after(()=>{Date.now=real;});return ms=>{now+=ms;};}
test('tree supports all six decorations, blank wishes, durable positions and safe placement bounds',async t=>{
 december(t);const env=await fixture(t);
 for(const shape of ['ball','star','bell','icicle','candy','gift']){
  assert.equal((await call(env,'tree','alice',{shape,color:'silver',wish:'',x:50,y:55})).status,200);
  const saved=await(await call(env,'tree','alice')).json();assert.equal(saved.total,1);assert.equal(saved.mine.shape,shape);assert.equal(saved.mine.color,'silver');assert.equal(saved.mine.wish,'');assert.equal(saved.mine.x,50);assert.equal(saved.mine.y,55);
 }
 for(const position of [{x:0,y:20},{x:50,y:99},{x:50},{x:null,y:55},{x:'50',y:55}])assert.equal((await call(env,'tree','bob',{...toy,...position})).status,400);
 assert.equal((await call(env,'tree','bob',{...toy,x:57,y:70})).status,200);
 const guest=await(await call(env,'tree')).json();assert.equal(guest.ornaments.find(x=>x.tag==='bob#1234').x,57);
});
test('Pikachu ornaments persist and can be replaced without losing their position',async t=>{
  december(t);const env=await fixture(t);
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
  december(t);const env=await fixture(t);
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
  december(t);const env=await fixture(t);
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

// The tree as the site serves it, with the edge's cache: `ran` are the statements the database was given since the last look,
// `elsewhere` puts back what was kept before a change, as another data centre still has it.
async function kept(t) {
  const pass=december(t),env=await fixture(t),store=edgeCache(t),{prepare}=env.DB;let asked=[];
  env.DB.prepare=sql=>{asked.push(sql);return prepare(sql);};
  const read=async(path,user)=>(await call(env,path,user)).json(),names=d=>d.ornaments.map(o=>o.tag.split('#')[0]);
  const change=async(path,user,body)=>assert.equal((await call(env,path,user,body)).status,200);
  return {env,pass,read,names,change,ran:()=>{const was=asked;asked=[];return was;},
    elsewhere:async work=>{const before=[...store].map(([url,entry])=>[url,entry.clone()]);await work();for(const [url,entry] of before)store.set(url,entry);}};
}
const wholeTree=sql=>/web_tree_ornaments/.test(sql)&&!/user_id=\?/.test(sql);
test('open trees share one read of the ornaments in ten seconds, and others\' new ones come without a reload',async t=>{
  const {pass,read,names,change,ran}=await kept(t);await change('tree','bob',toy);ran();
  for(let i=0;i<3;i++){for(const d of await Promise.all([undefined,'alice','bob'].map(user=>read('tree',user))))assert.deepEqual(names(d),['bob']);pass(3000);}
  assert.equal(ran().filter(wholeTree).length,1);
  await change('tree','owner',toy);ran();
  assert.deepEqual(names(await read('tree')),['owner','bob']);assert.equal(ran().filter(wholeTree).length,1);
});
test('a visitor finds their own ornament hung, moved and taken down at once, though an older copy of the tree is still kept',async t=>{
  const {env,pass,read,names,change,ran,elsewhere}=await kept(t);await change('tree','bob',toy);
  assert.deepEqual(names(await read('tree','alice')),['bob']);ran();
  await elsewhere(()=>change('tree','alice',{...toy,x:50,y:60}));ran();
  let d=await read('tree','alice');
  assert.deepEqual(names(d),['alice','bob']);assert.equal(d.total,2);assert.deepEqual(d.items,d.ornaments);assert.deepEqual(d.mine,d.items[0]);assert.equal(d.mine.x,50);
  assert.equal(ran().filter(wholeTree).length,0,'the older copy was there');
  assert.deepEqual(names(await read('tree')),['bob'],'the others wait for its seconds to be over');
  pass(10000);assert.deepEqual(names(await read('tree')),['alice','bob']);
  // Moved: in its old place among the others, which the copy has too.
  await change('tree','owner',toy);await read('tree','alice');
  await elsewhere(()=>change('tree','alice',{shape:'bell',color:'blue',wish:'',x:52,y:70}));
  d=await read('tree','alice');assert.deepEqual(names(d),['owner','alice','bob']);assert.deepEqual([d.total,d.ornaments[1].shape,d.ornaments[1].x],[3,'bell',52]);
  await elsewhere(()=>change('tree-delete','alice',{id:d.mine.id}));
  d=await read('tree','alice');assert.deepEqual(names(d),['owner','bob']);assert.equal(d.total,2);assert.equal(d.mine,null);
  assert.equal(env.db.prepare('SELECT count(*) AS n FROM web_tree_ornaments').get().n,2);
});
test('an ornament the staff takes down is gone from the tree and from the home page with the next answer',async t=>{
  const {read,names,change}=await kept(t);await change('tree','bob',toy);
  const {ornaments:[{id}]}=await read('tree','moderator');assert.equal((await read('tree-summary')).total,1);
  await change('tree-delete','moderator',{id});
  assert.deepEqual(names(await read('tree','moderator')),[]);assert.deepEqual(names(await read('tree')),[]);
  assert.equal((await read('tree-summary')).total,0);
});
test('the home page has the tree\'s numbers from one short read a minute, whoever asks and signed in or not',async t=>{
  const {env,pass,read,change,ran}=await kept(t),{year,closes}=treeSeason(Date.now());
  assert.deepEqual(await read('tree-summary'),{year,closes,open:true,total:0,items:[]});
  for(const user of ['alice','bob','owner','admin'])await change('tree',user,toy);ran();
  const numbers={year,closes,open:true,total:4,items:['admin#1234','owner#1234','bob#1234'].map(tag=>({tag}))};
  for(let i=0;i<12;i++){for(const d of await Promise.all([undefined,'alice','moderator'].map(user=>read('tree-summary',user))))assert.deepEqual(d,numbers);pass(4900);}
  // Not even the visitor's session is looked up.
  let statements=ran();assert.equal(statements.length,1,statements.join('\n'));
  env.db.prepare('DELETE FROM web_tree_ornaments WHERE user_id=?').run('101');pass(1200);
  assert.equal((await read('tree-summary')).total,3);assert.equal(ran().length,1);
  assert.equal((await call(env,'tree-summary','alice',{})).status,405);
});
test('the tree closes at the moment of the New Year, whatever is kept',async t=>{
  const {pass,read,change}=await kept(t);await change('tree','bob',toy);
  pass(treeSeason(Date.now()).closes-Date.now()-1);
  for(const path of ['tree','tree-summary'])assert.equal((await read(path)).open,true);
  pass(1);
  for(const path of ['tree','tree-summary']){const d=await read(path);assert.equal(d.open,false);assert.equal(d.total,1);}
});
