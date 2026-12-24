import test from 'node:test';
import assert from 'node:assert/strict';
import {modules} from './web-client-helpers.js';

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
// runs the timers that are due; `asked` are the requests made and `server` what answers them.
const summary=(total,more)=>({year:2026,open:true,closes:Date.UTC(2026,11,31,21),total,items:[{tag:'Alice#1234'},{tag:'Bob#1234'}],...more});
async function home(){
 const timers=new Map(),observers=new Set(),asked=[],server={answer:()=>summary(20)},settled=async()=>{for(let i=0;i<5;i++)await new Promise(setImmediate);};
 let now=Date.UTC(2026,11,10,12),timerId=0,shown=null;
 const node=()=>({innerHTML:'',textContent:'',hidden:false,isConnected:true,style:{},dataset:{},children:[],classList:{toggle(){}},
  querySelector:()=>node(),querySelectorAll:()=>[],setAttribute(){},removeAttribute(){},addEventListener(){}});
 const app={querySelector:selector=>shown?.selector===selector?shown:null};
 const window=Object.assign(new EventTarget(),{I18N:{},W3_NEW_DESIGN:true}),document=Object.assign(new EventTarget(),{hidden:false});
 const c=await modules(['10-data-04.js','38-community.js'],{window,document,app,pages:{},AbortController,lang:'en',AUTH:{},fmtInt:String,esc:String,loginUrl:()=>'',
  Date:class extends Date{static now(){return now;}},
  MutationObserver:class{constructor(fn){this.fn=fn;}observe(){observers.add(this.fn);}disconnect(){observers.delete(this.fn);}},
  setTimeout(fn,ms){timers.set(++timerId,{fn,at:now+ms});return timerId;},clearTimeout(id){timers.delete(id);},
  fetch:async path=>{asked.push(path);const body=await server.answer(path);return body?{ok:true,json:async()=>body}:{ok:false,status:503};}});
 const leave=()=>{if(shown)shown.isConnected=false;shown=null;for(const gone of [...observers])gone();};
 const show=(selector,run)=>{leave();shown=Object.assign(node(),{selector,banner:{'.tree-kicker':node(),'.tree-join':node()}});
  shown.closest=()=>({querySelector:part=>shown.banner[part]});const drawn=shown;run();return drawn;};
 return {asked,server,settled,leave,window,document,timers,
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
