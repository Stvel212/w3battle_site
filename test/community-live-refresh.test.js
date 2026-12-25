import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {modules} from './web-client-helpers.js';
import {treeSeason} from '../src/web-community.js';

test('tree refresh does not overlap, pauses in hidden tabs and cleans up after navigation',async()=>{
 const timers=new Map(),window=Object.assign(new EventTarget(),{I18N:{}}),document=Object.assign(new EventTarget(),{hidden:false});
 let timerId=0,observe,disconnected=false,requests=0,complete;
 const c=await modules(['38-community.js'],{window,document,pages:{},app:{},AbortController,
  MutationObserver:class{constructor(fn){observe=fn;}observe(){}disconnect(){disconnected=true;}},
  setTimeout(fn,ms){timers.set(++timerId,{fn,ms});return timerId;},clearTimeout(id){timers.delete(id);}});
 const root={isConnected:true};
 c.get('communityLiveRefresh')(root,()=>{requests++;return new Promise(resolve=>{complete=resolve;});});
 assert.equal([...timers.values()][0].ms,3000);
 const first=[...timers.values()][0].fn();
 window.dispatchEvent(new Event('focus'));window.dispatchEvent(new Event('online'));
 assert.equal(requests,1);complete(true);await first;
 document.hidden=true;document.dispatchEvent(new Event('visibilitychange'));
 assert.equal(timers.size,0);assert.equal(requests,1);
 document.hidden=false;document.dispatchEvent(new Event('visibilitychange'));
 assert.equal(requests,2);complete(false);await new Promise(setImmediate);
 assert.equal([...timers.values()][0].ms,6000);
 const retry=[...timers.values()][0].fn();complete(true);await retry;
 assert.equal([...timers.values()][0].ms,3000);
 root.isConnected=false;observe();assert.equal(disconnected,true);assert.equal(timers.size,0);
 window.dispatchEvent(new Event('focus'));assert.equal(requests,3);
});

// The tree's banner on the home page. `open` draws the page anew, `leave` goes to another one, `pass` lets time go by and
// runs the timers that are due; `asked` are the requests made and `server` what answers them. `tree` draws the page of the
// tree for `auth`, the account as the page knows it; a part of the page asked for by its selector is one and the same node.
const summary=(total,more)=>({year:2026,open:true,closes:Date.UTC(2026,11,31,21),total,items:[{tag:'Alice#1234'},{tag:'Bob#1234'}],...more});
async function home(now=Date.UTC(2026,11,10,12)){
 const timers=new Map(),observers=new Set(),asked=[],server={answer:()=>summary(20)},settled=async()=>{for(let i=0;i<5;i++)await new Promise(setImmediate);};
 let timerId=0,shown=null;
 const node=()=>{const parts=new Map();let html='';return {drawn:0,get innerHTML(){return html;},set innerHTML(value){html=value;this.drawn++;},
  textContent:'',hidden:false,isConnected:true,style:{},dataset:{},children:[],classList:{toggle(){}},value:'',
  querySelector(selector){if(!parts.has(selector))parts.set(selector,node());return parts.get(selector);},querySelectorAll:()=>[],attributes:{},setAttribute(name,value){this.attributes[name]=value;},removeAttribute(name){delete this.attributes[name];},addEventListener(){}};};
 const app={querySelector:selector=>shown?.selector===selector?shown:null},route={generation:1};
 const window=Object.assign(new EventTarget(),{I18N:{},W3_NEW_DESIGN:true}),document=Object.assign(new EventTarget(),{hidden:false});
 const c=await modules(['10-data-04.js','20-ui-00.js','20-ui-05.js','38-community.js'],{window,document,app,pages:{},route,AbortController,lang:'en',fmtInt:String,esc:String,loginUrl:()=>'',
  Date:class extends Date{static now(){return now;}},getComputedStyle:()=>({height:'606.4px'}),
  MutationObserver:class{constructor(fn){this.fn=fn;}observe(){observers.add(this.fn);}disconnect(){observers.delete(this.fn);}},
  setTimeout(fn,ms){timers.set(++timerId,{fn,at:now+ms});return timerId;},clearTimeout(id){timers.delete(id);},
  fetch:async path=>{asked.push(path);const body=await server.answer(path);return body?{ok:true,json:async()=>body}:{ok:false,status:503};}});
 const leave=()=>{if(shown)shown.isConnected=false;shown=null;for(const gone of [...observers])gone();};
 const show=(selector,run)=>{leave();shown=Object.assign(node(),{selector,banner:{'.tree-kicker':node(),'.tree-join':node()}});
  shown.closest=()=>({querySelector:part=>shown.banner[part]});const drawn=shown;run();return drawn;};
 return {asked,server,settled,leave,window,document,timers,route,auth:c.get('AUTH'),season:c.get('treeSeason'),
  open:()=>show('[data-tree-meta]',c.get('communityTreeBannerLoad')),tree:()=>show('.tree-page',c.get('pages').tree),
  pass:async ms=>{const until=now+ms;for(;;){const [id,next]=[...timers].filter(([,timer])=>timer.at<=until).sort((a,b)=>a[1].at-b[1].at)[0]??[];if(!next)break;now=next.at;timers.delete(id);next.fn();await settled();}now=until;}};
}
const count=box=>box.innerHTML.match(/<b>(\d+)<\/b>/)?.[1];

test('the home page asks for the tree\'s numbers once as it opens, though it is drawn twice, and then once a minute',async()=>{
 const page=await home();let answer;page.server.answer=()=>new Promise(done=>{answer=done;});
 page.open();await page.settled();const box=page.open();await page.settled();
 assert.deepEqual(page.asked,['/community/tree-summary']);
 answer(summary(20));await page.settled();
 assert.equal(count(box),'20');assert.match(box.innerHTML,/Alice, Bob/);
 page.server.answer=()=>summary(21);
 await page.pass(60000);assert.equal(page.asked.length,1);assert.equal(page.timers.size,1);
 await page.pass(1000);assert.equal(page.asked.length,2);assert.equal(count(box),'21');
 await page.pass(10*61000);assert.equal(page.asked.length,12);
 page.leave();await page.pass(3600000);assert.equal(page.asked.length,12);assert.equal(page.timers.size,0);
});
test('the tree\'s numbers held are in a new drawing of the home page at once, and a return to the tab within the minute asks for nothing',async()=>{
 const page=await home();page.open();await page.settled();
 await page.pass(30000);page.leave();
 page.server.answer=()=>new Promise(()=>{});
 const again=page.open();await page.settled();assert.equal(count(again),'20');
 for(const event of ['focus','online'])page.window.dispatchEvent(new Event(event));
 page.document.dispatchEvent(new Event('visibilitychange'));await page.settled();
 assert.equal(page.asked.length,1);
 // Later than that they are still shown at once, and the new ones when they come.
 page.leave();await page.pass(120000);let answer;page.server.answer=()=>new Promise(done=>{answer=done;});
 const later=page.open();await page.settled();assert.equal(count(later),'20');assert.equal(page.asked.length,2);
 answer(summary(25));await page.settled();assert.equal(count(later),'25');
});
test('the numbers read by the page of the tree are the ones the home page shows after it',async()=>{
 const page=await home();page.open();await page.settled();
 page.server.answer=()=>({...summary(21,{items:[]}),ornaments:[],next:null,mine:null});
 page.tree();await page.settled();page.leave();
 assert.deepEqual(page.asked,['/community/tree-summary','/community/tree']);
 const box=page.open();await page.settled();assert.equal(count(box),'21');assert.equal(page.asked.length,2);
});
test('a closed tree is asked for once',async()=>{
 const page=await home();page.server.answer=()=>summary(40,{open:false});
 const box=page.open();await page.settled();
 assert.equal(count(box),'40');assert.match(box.innerHTML,/Happy New Year/);assert.match(box.banner['.tree-kicker'].textContent,/2026/);
 await page.pass(3600000);assert.equal(page.asked.length,1);
});
test('a home page without the tree\'s numbers says so and soon tries again',async()=>{
 const page=await home();page.server.answer=()=>null;
 const box=page.open();await page.settled();assert.match(box.textContent,/temporarily unavailable/);
 await page.pass(3000);assert.equal(page.asked.length,2);
 await page.pass(5999);assert.equal(page.asked.length,2);
 page.server.answer=()=>summary(20);await page.pass(1);assert.equal(page.asked.length,3);assert.equal(count(box),'20');
 // Numbers on the page stay there however long the later requests fail; ones too old for a new drawing are not put in it.
 box.textContent='';page.server.answer=()=>null;await page.pass(15*60000);assert.ok(page.asked.length>12);assert.equal(count(box),'20');assert.equal(box.textContent,'');
 page.leave();
 const late=page.open();await page.settled();assert.equal(count(late),undefined);assert.match(late.textContent,/temporarily unavailable/);
});

// The page of the tree. An answer: `mine` is the visitor's own ornament.
const hung=(id,name)=>({id,tag:name+'#1234',shape:'star',color:'gold',wish:'Peace',x:50,y:50}),tree=(more={})=>({...summary(2),items:[hung(2,'Alice'),hung(1,'Bob')],ornaments:[],next:null,mine:null,...more});
const editor=page=>page.querySelector('.tree-editor'),list=page=>page.querySelector('.tree-recent-list').innerHTML,rows=html=>html.split('tree-recent-item').length-1,toCome=/tocome/;
const later=page=>{let answer;page.server.answer=()=>new Promise(done=>{answer=done;});return value=>answer(value);};

test('the page of the tree stands in full before the tree has come, and the answer moves nothing in it',async()=>{
 // A guest: nothing of the editor waits for the tree, so the answer does not draw it again under the visitor's hand.
 const page=await home();let answer=later(page);const guest=page.tree();
 assert.match(editor(guest).innerHTML,/Sign in to decorate/);assert.equal(rows(list(guest)),5);assert.match(list(guest),toCome);
 assert.equal(guest.querySelector('[data-tree-days]').textContent,22);assert.equal(guest.querySelector('[data-tree-total]').textContent,'…');
 const drawn=editor(guest).drawn;answer(tree());await page.settled();
 assert.equal(editor(guest).drawn,drawn);assert.equal(rows(list(guest)),2);assert.doesNotMatch(list(guest),toCome);
 assert.equal(guest.querySelector('[data-tree-total]').textContent,'2');
 // A player: the form is there and sleeps until their own ornament has come. One button more takes no line of its own.
 page.auth.user={battletag:'Alice#1234'};answer=later(page);const player=page.tree(),waiting=editor(player).innerHTML;
 assert.match(waiting,/<form inert>/);assert.match(waiting,/<input id="tree-wish"[^>]* disabled/);assert.match(waiting,/Hang ornament/);assert.doesNotMatch(waiting,/tree-remove-own/);
 answer(tree({mine:hung(2,'Alice')}));await page.settled();
 assert.match(editor(player).innerHTML,/<form>/);assert.match(editor(player).innerHTML,/value="Peace"/);assert.doesNotMatch(editor(player).innerHTML,/<input[^>]* disabled/);
 assert.match(editor(player).innerHTML,/<div class="tree-form-actions"><button type="submit"[^>]*>Move ornament<\/button><button type="button" class="tree-remove-own"[^>]*>Remove<\/button><\/div>/);
 // January: the closed tree at once.
 const closed=await home(Date.UTC(2027,0,5));later(closed);const january=closed.tree();
 assert.match(editor(january).innerHTML,/Our tree is decorated/);assert.equal(january.querySelector('[data-tree-deadline]').textContent,'Happy New Year!');
 assert.equal(january.querySelector('.tree-scene').attributes.tabindex,undefined);
});
test('a visitor whose clock is wrong gets the open tree with the answer',async()=>{
 const page=await home(Date.UTC(2027,0,5)),answer=later(page),shown=page.tree();assert.match(editor(shown).innerHTML,/Our tree is decorated/);
 answer(tree());await page.settled();
 assert.match(editor(shown).innerHTML,/Sign in to decorate/);assert.deepEqual(shown.querySelector('.tree-scene').attributes,{role:'group',tabindex:'0'});
});
test('after an ornament is hung the tree is asked for anew and the form is drawn again, though the ornament is the same',async()=>{
 const page=await home();page.auth.user={battletag:'Alice#1234'};page.server.answer=()=>tree();
 const shown=page.tree();await page.settled();
 const hang=async()=>{const scene=shown.querySelector('.tree-scene');scene.onkeydown({target:scene,key:'Enter',preventDefault(){}});await editor(shown).querySelector('form').onsubmit({preventDefault(){}});await page.settled();};
 page.server.answer=()=>tree({mine:hung(2,'Alice')});
 await hang();assert.equal(page.asked.length,3);assert.match(editor(shown).innerHTML,/Move ornament/);
 const drawn=editor(shown).drawn;await hang();assert.equal(page.asked.length,5);assert.equal(editor(shown).drawn,drawn+1);
 // Left before the newer tree has come: what was read before the change is not shown again.
 let saved=false;page.server.answer=()=>saved?new Promise(()=>{}):(saved=true,{});hang();await page.settled();page.leave();
 assert.equal(page.asked.length,7);assert.match(list(page.tree()),toCome);
});
test('opened by its address the page of the tree is drawn twice and asks for the tree once',async()=>{
 for(const between of [false,true]){
  const page=await home(),answer=later(page);page.auth.user={battletag:'Alice#1234'};
  const first=page.tree();assert.match(editor(first).innerHTML,/<form inert>/);
  if(between){answer(tree({mine:hung(2,'Alice')}));await page.settled();assert.match(editor(first).innerHTML,/<form>/);}
  const second=page.tree();assert.equal(toCome.test(list(second)),!between);
  if(!between){answer(tree({mine:hung(2,'Alice')}));await page.settled();}
  assert.match(editor(second).innerHTML,/<form>/);assert.match(editor(second).innerHTML,/value="Peace"/);assert.equal(rows(list(second)),2);
  assert.deepEqual(page.asked,['/community/tree']);
  await page.pass(3000);assert.equal(page.asked.length,2);
 }
});
test('the page of the tree that is not drawn again, for the visitor is typing elsewhere, has its form with the next answer',async()=>{
 // A page that could not say who has opened it: the account comes with an answer of its own, but the second drawing is left
 // out while a field has the focus (web/modules/99-boot-00.js).
 const page=await home();page.server.answer=()=>tree({mine:hung(2,'Alice')});
 const shown=page.tree();await page.settled();assert.match(editor(shown).innerHTML,/Sign in to decorate/);
 page.auth.user={battletag:'Alice#1234'};await page.pass(3000);
 assert.match(editor(shown).innerHTML,/<form>/);assert.match(editor(shown).innerHTML,/value="Peace"/);
});
test('a place chosen on the tree is told to the start, which then does not draw the page over it',async()=>{
 const page=await home();page.auth.user={battletag:'Alice#1234'};page.server.answer=()=>tree();
 const shown=page.tree(),scene=shown.querySelector('.tree-scene'),choose=()=>scene.onkeydown({target:scene,key:'Enter',preventDefault(){}});
 choose();assert.equal(page.route.touched,undefined,'the form still sleeps');
 await page.settled();choose();assert.equal(page.route.touched,page.route.generation);
});
test('a page of the tree opened anew shows the tree held at once and asks for a newer one, but not what another visitor was told',async()=>{
 const page=await home();page.auth.user={battletag:'Alice#1234'};page.server.answer=()=>tree({mine:hung(2,'Alice')});
 page.tree();await page.settled();page.leave();await page.pass(60000);
 let answer=later(page);const again=page.tree();
 assert.equal(rows(list(again)),2);assert.match(editor(again).innerHTML,/<form>/);assert.equal(page.asked.length,2);
 // The same ornament does not draw the form again; what is typed stays even when another one comes.
 const drawn=editor(again).drawn;answer(tree({mine:hung(2,'Alice')}));await page.settled();assert.equal(editor(again).drawn,drawn);
 editor(again).querySelector('input').oninput();page.server.answer=()=>tree({mine:hung(3,'Alice')});await page.pass(3000);assert.equal(editor(again).drawn,drawn);
 page.auth.user=null;answer=later(page);const guest=page.tree();
 assert.match(editor(guest).innerHTML,/Sign in to decorate/);assert.equal(rows(list(guest)),5);assert.match(list(guest),toCome);
 // One held for more than ten minutes is not shown.
 answer(tree());await page.settled();page.leave();await page.pass(11*60000);later(page);assert.match(list(page.tree()),toCome);
});
test('a page of the tree without an answer keeps its places, leaves nothing that looks as if it still loads, and recovers by itself',async()=>{
 const page=await home();page.auth.user={battletag:'Alice#1234'};page.server.answer=()=>null;
 const shown=page.tree();await page.settled();
 assert.match(editor(shown).innerHTML,/<p role="alert">[^<]+<\/p><button[^>]*data-tree-retry/);assert.equal(editor(shown).style.minHeight,'606.4px');assert.equal(list(shown),'');
 page.server.answer=()=>tree();await page.pass(3000);
 assert.match(editor(shown).innerHTML,/<form>/);assert.equal(editor(shown).style.minHeight,'');assert.equal(rows(list(shown)),2);
});
test('the page of the tree counts the season as the server does',async()=>{
 const {season}=await home();
 // The first and the last moment of the open tree by Moscow time, and the middle of every month.
 const moments=[2025,2026,2027].flatMap(year=>[Date.UTC(year,9,31,21),Date.UTC(year,11,31,21)].flatMap(at=>[at-1,at]).concat(Array.from({length:12},(_,month)=>Date.UTC(year,month,15))));
 for(const at of moments)assert.deepEqual({...season(at)},treeSeason(at),new Date(at).toISOString());
 assert.deepEqual(moments.slice(0,4).map(at=>season(at).open),[false,true,true,false]);
});
test('the list of the last ornaments is one height with many rows, with few and with none',async()=>{
 const css=await fs.readFile(new URL('../web/styles/community.css',import.meta.url),'utf8'),rule=css.match(/\.tree-recent-list\{([^}]*)\}/)[1];
 assert.match(rule,/(^|;)height:285px/);assert.match(rule,/align-content:start/);
});
