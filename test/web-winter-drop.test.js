import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fixture,webRequest} from './web-auth-helpers.js';
import {webRoute} from '../src/web-router.js';
import {ApiError,json} from '../src/http.js';
import {WinterDrop,dropRandom,dropRank,DROP_MAX_FRAMES} from '../src/winter-drop-engine.js';
import {modules} from './web-client-helpers.js';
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

// Enough of a page for the game's block: elements that remember what they are given, a clock moved by hand, and a server
// that answers at once unless its answer is held. A page is drawn as the site draws it: all that is inside #app anew.
class Part extends EventTarget{
 children=[];parentElement=null;hidden=false;textContent='';dataset={};names=new Set();inside=new Map();
 classList={toggle:(name,on)=>void(on?this.names.add(name):this.names.delete(name)),contains:name=>this.names.has(name)};
 querySelector(selector){if(!this.inside.has(selector))this.inside.set(selector,new Part());return this.inside.get(selector);}
 querySelectorAll(){return [];}
 setAttribute(){}
 removeAttribute(){}
 getContext(){return null;}
 append(...parts){for(const part of parts)this.insertBefore(part,null);}
 insertBefore(part,before){part.remove();part.parentElement=this;const at=before?this.children.indexOf(before):-1;this.children.splice(at<0?this.children.length:at,0,part);}
 replaceChildren(...parts){for(const part of [...this.children])part.remove();this.append(...parts);}
 remove(){const from=this.parentElement;if(from)from.children.splice(from.children.indexOf(this),1);this.parentElement=null;}
 get isConnected(){return this.root||!!this.parentElement?.isConnected;}
}
const RESULTS={user:{bt:'Alice#1234'},record:{by:'Bob#5678',caught:150,rank:'Grand Master',at:1},personal:{by:'Alice#1234',caught:62,rank:'Platinum',at:2},recent:[62,150,9].map((caught,i)=>({id:'r'+i,by:'Alice#1234',caught,rank:dropRank(caught),at:i}))};
async function visit({path='/',hash='',signedOut=false,hidden=false,held=false,status=signedOut?401:200}={}){
 const app=new Part(),chip=new Part(),document=new Part(),window=new Part(),asked=[],answers=[],frames=[],timers=new Map(),watchers=new Map();
 app.root=true;chip.hidden=true;window.W3_NEW_DESIGN=true;
 let now=1000,ids=0,stops=0;const AUTH={user:null,checked:false},location={pathname:path,hash},server={status,held};
 Object.assign(document,{hidden,documentElement:new Part(),createElement:()=>Object.assign(new Part(),{scrollIntoView(){if(this.isConnected)stops++;}}),getElementById:id=>({app,userchip:chip})[id],querySelector:selector=>selector==='.d2home'?app.children.find(part=>part.home)??null:null});
 document.documentElement.lang='en';if(signedOut)document.documentElement.dataset.signedOut='';
 const settle=()=>new Promise(resolve=>setImmediate(resolve)),changed=async part=>{watchers.get(part)?.();await settle();};
 await modules(['49-winter-drop.js'],{window,document,location,AUTH,AbortController,Event,Image:class{decode(){return Promise.resolve();}},
  MutationObserver:class{constructor(run){this.run=run;}observe(part){watchers.set(part,this.run);}disconnect(){}},
  ResizeObserver:class{observe(){}disconnect(){}},IntersectionObserver:class{observe(){}disconnect(){}},
  performance:{now:()=>now},setTimeout:(run,ms)=>{timers.set(++ids,{run,at:now+ms});return ids;},clearTimeout:id=>timers.delete(id),setInterval:(run,ms)=>{const id=++ids,next=()=>timers.set(id,{run:()=>{next();run();},at:now+ms});next();return id;},
  requestAnimationFrame:run=>frames.push(run),cancelAnimationFrame(){},
  fetch:url=>{asked.push(url);const answer={ok:server.status===200,status:server.status,json:async()=>structuredClone(RESULTS)};return server.held?new Promise(resolve=>answers.push(()=>resolve(answer))):Promise.resolve(answer);}});
 await settle();
 const draw=async home=>{const page=new Part();page.home=home;if(home){page.chat=page.querySelector('.d2chat');page.append(new Part(),page.chat);}app.replaceChildren(page);await changed(app);};
 return {asked,server,root:document.documentElement,
  // The next frame; how many times the page has been brought to the game.
  frame(){for(const run of frames.splice(0))run();return stops;},
  async answer(){for(const send of answers.splice(0))send();await settle();},
  // The page is opened: home is drawn at once, and again when the account is known.
  async open(user){if(path==='/')await draw(true);await this.account(user);await draw(path==='/');},
  async account(user){AUTH.user=user;AUTH.checked=true;chip.hidden=!user;await changed(chip);},
  async go(to){location.pathname=to;await draw(to==='/');},
  async wait(ms){for(const end=now+ms;;){const [id,timer]=[...timers].filter(([,timer])=>timer.at<=end).sort((a,b)=>a[1].at-b[1].at)[0]??[];if(!timer){now=end;return;}timers.delete(id);now=timer.at;timer.run();await settle();}},
  async back(){window.dispatchEvent(new Event('focus'));document.dispatchEvent(new Event('visibilitychange'));await settle();},
  async look(){document.hidden=false;await this.back();},
  get block(){const home=document.querySelector('.d2home'),block=home?.children.find(part=>part.id==='newyear-drop');if(!block)return null;
   const text=selector=>block.querySelector(selector).textContent,rows=block.querySelector('.drop-history ol').children;
   return {waiting:block.names.has('drop-waiting'),beforeChat:home.children.indexOf(block)===home.children.indexOf(home.chat)-1,record:text('.drop-record b'),personal:text('.drop-personal b'),note:text('.drop-network'),
    rows:rows.map(row=>{const [portrait,info]=row.children;return {link:info?.children[0].href,picture:portrait?.children[0].src};})};}};
}
const ALICE={battletag:'Alice#1234'},MINUTE=60000;

test('a visitor who is not signed in asks for nothing and sees no game, on the home page or any other',async()=>{
 for(const path of ['/','/ladder']){
  const page=await visit({path,signedOut:true});await page.open(null);await page.wait(5*MINUTE);await page.back();await page.go('/ladder');await page.go('/');
  assert.deepEqual([page.asked,page.block],[[],null],path);
 }
 // The page could not tell (the account's lookup failed): the game goes as soon as it is known that nobody is signed in.
 const page=await visit({status:401,held:true});await page.open(null);assert.deepEqual([page.asked.length,page.block],[1,null]);
 await page.answer();await page.wait(5*MINUTE);await page.back();assert.deepEqual([page.asked.length,page.block],[1,null]);
});
test('a visitor who is signed in asks for the results on the home page only, once at its opening and then once in 30 seconds',async()=>{
 const other=await visit({path:'/ladder'});await other.open(ALICE);await other.wait(5*MINUTE);await other.back();
 assert.deepEqual([other.asked,other.block],[[],null]);
 // An old link /#/ladder is answered by the home page's address, but it is the ladder that is opened.
 assert.deepEqual((await visit({hash:'#/ladder'})).asked,[]);
 const home=await visit();assert.deepEqual(home.asked,['/winter-drop/stats'],'asked for with the page, before anything is drawn');
 await home.open(ALICE);await home.back();assert.equal(home.asked.length,1,'not again when the page is drawn anew, the account is known or the window is returned to');
 assert.equal(home.block.beforeChat,true);
 await home.wait(29000);assert.equal(home.asked.length,1);await home.wait(1000);assert.equal(home.asked.length,2);
 await home.wait(5*MINUTE);assert.equal(home.asked.length,12);
 await home.go('/ladder');await home.wait(5*MINUTE);await home.back();assert.equal(home.asked.length,12,'nothing once the home page is left');
});
test('the home page opened from another one has the game at once, and keeps the places of its results until they are in',async()=>{
 const page=await visit({path:'/ladder',held:true});await page.open(ALICE);await page.go('/');
 assert.deepEqual(page.block,{waiting:true,beforeChat:true,record:'—',personal:'—',note:'',rows:Array(5).fill({link:undefined,picture:undefined})});
 assert.match(await readFile(new URL('../web/new-design/design.css',import.meta.url),'utf8'),/\.drop-waiting [^{]*\{ visibility:hidden; \}/,'the lines that keep the places are not seen');
 assert.equal(page.asked.length,1);await page.answer();
 const {waiting,record,personal,rows}=page.block;assert.deepEqual([waiting,record,personal,rows.length],[false,150,62,3]);
 assert.deepEqual(rows[0],{link:'/player/Alice%231234',picture:'/account-profile/avatar?tag=Alice%231234'});
 // Back within the 30 seconds: the results of before, no request until its time. Back later: the same results, and a request.
 await page.wait(10000);await page.go('/ladder');await page.go('/');
 assert.deepEqual([page.block.waiting,page.block.record,page.asked.length],[false,150,1]);
 await page.wait(20000);assert.equal(page.asked.length,2);await page.answer();
 await page.go('/ladder');await page.wait(45000);assert.equal(page.asked.length,2);await page.go('/');
 assert.deepEqual([page.block.waiting,page.block.record,page.asked.length],[false,150,3]);
});
test('the game comes and goes with the account, without the page being opened anew',async()=>{
 const guest=await visit({signedOut:true});await guest.open(null);assert.deepEqual([guest.block,guest.asked.length],[null,0]);
 guest.server.status=200;await guest.account(ALICE);assert.deepEqual([guest.block.beforeChat,guest.block.record,guest.asked.length],[true,150,1]);
 const page=await visit();await page.open(ALICE);assert.ok(page.block);
 await page.account(null);assert.equal(page.block,null);
 await page.wait(5*MINUTE);await page.back();await page.go('/ladder');await page.go('/');assert.deepEqual([page.block,page.asked.length],[null,1]);
 // The session was ended elsewhere: one refusal, and no more of them but one for every return to the window.
 const over=await visit();await over.open(ALICE);over.server.status=401;await over.wait(5*MINUTE);
 assert.deepEqual([over.block,over.asked.length],[null,2]);
 await over.back();assert.deepEqual([over.block,over.asked.length],[null,3]);
 // Signed in again in another tab: the game is back at once, and goes on as before.
 over.server.status=200;await over.back();assert.deepEqual([over.block.record,over.asked.length],[150,4]);
 await over.wait(MINUTE);assert.equal(over.asked.length,6);
});
test('the address of the game itself, /#newyear-drop, stops at it when the design is in place',async()=>{
 const page=await visit({hash:'#newyear-drop'});page.root.classList.toggle('new-design-loading',true);await page.open(ALICE);
 assert.deepEqual([page.frame(),page.frame()],[0,0],'not while the page is unseen and its heights are others');
 page.root.classList.toggle('new-design-loading',false);assert.deepEqual([page.frame(),page.frame()],[1,1],'once');
 const plain=await visit();await plain.open(ALICE);assert.equal(plain.frame(),0);
});
test('a failed answer leaves the game in place, and a tab that is not looked at asks for nothing',async()=>{
 const failed='Could not refresh results',shown=({waiting,record,note})=>[waiting,record,note];
 const page=await visit({status:503});await page.open(ALICE);assert.deepEqual(shown(page.block),[true,'—',failed],'it is said in the block drawn after the answer too');
 await page.wait(MINUTE);assert.equal(page.asked.length,3);
 page.server.status=200;await page.wait(MINUTE/2);assert.deepEqual(shown(page.block),[false,150,'']);
 await page.go('/ladder');await page.go('/');assert.deepEqual(shown(page.block),[false,150,''],'and no more after a good answer');
 page.server.status=503;await page.wait(MINUTE/2);assert.deepEqual(shown(page.block),[false,150,failed],'the results of before stay');
 const hidden=await visit({hidden:true});await hidden.open(ALICE);await hidden.wait(5*MINUTE);
 assert.deepEqual([hidden.asked,hidden.block.waiting],[[],true]);
 await hidden.look();assert.deepEqual([hidden.asked.length,hidden.block.waiting],[1,false]);
});
