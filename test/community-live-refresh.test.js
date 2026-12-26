import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {client,modules,settle} from './web-client-helpers.js';
import {smallDocument} from './small-dom.js';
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
// `banner` is what the page has drawn of the tree, with the banner's own node and its words; `app` holds the page's html and
// `texts` of a node is all that it and its parts say.
const summary=(total,more)=>({year:2026,open:true,closes:Date.UTC(2026,11,31,21),total,items:[{tag:'Alice#1234'},{tag:'Bob#1234'}],...more});
async function home(now=Date.UTC(2026,11,10,12)){
 const timers=new Map(),observers=new Set(),asked=[],server={answer:()=>summary(20)},settled=async()=>{for(let i=0;i<5;i++)await new Promise(setImmediate);};
 let timerId=0,shown=null;
 const node=()=>{const parts=new Map();let html='';return {drawn:0,get innerHTML(){return html;},set innerHTML(value){html=value;this.drawn++;},
  textContent:'',hidden:false,isConnected:true,style:{},dataset:{},children:[],classList:{toggle(){}},value:'',
  texts(){return [html,this.textContent,...Object.values(this.attributes),...[...parts.values()].map(part=>part.texts())].join('\n');},
  querySelector(selector){if(!parts.has(selector))parts.set(selector,node());return parts.get(selector);},querySelectorAll:()=>[],attributes:{},setAttribute(name,value){this.attributes[name]=value;},removeAttribute(name){delete this.attributes[name];},addEventListener(){}};};
 const app={querySelector:selector=>shown?.selector===selector?shown:null},route={generation:1};
 const window=Object.assign(new EventTarget(),{I18N:{},W3_NEW_DESIGN:true}),document=Object.assign(new EventTarget(),{hidden:false});
 const c=await modules(['10-data-04.js','20-ui-00.js','20-ui-05.js','38-community.js'],{window,document,app,pages:{},route,AbortController,lang:'en',t:String,fmtInt:String,esc:String,loginUrl:()=>'',
  Date:class extends Date{static now(){return now;}},getComputedStyle:()=>({height:'606.4px'}),
  MutationObserver:class{constructor(fn){this.fn=fn;}observe(){observers.add(this.fn);}disconnect(){observers.delete(this.fn);}},
  setTimeout(fn,ms){timers.set(++timerId,{fn,at:now+ms});return timerId;},clearTimeout(id){timers.delete(id);},
  fetch:async path=>{asked.push(path);const body=await server.answer(path);return body?{ok:true,json:async()=>body}:{ok:false,status:503};}});
 const leave=()=>{if(shown)shown.isConnected=false;shown=null;for(const gone of [...observers])gone();};
 const show=(selector,run)=>{leave();shown=Object.assign(node(),{selector});const drawn=shown;run(shown);return drawn;};
 const banner=box=>{
  const html=c.get('communityTreeBanner')(),part=pattern=>html.match(pattern)[1],drawn=box.banner=node(),kicker=drawn.querySelector('.tree-kicker'),text=drawn.querySelector('.tree-banner-copy p'),join=drawn.querySelector('.tree-join');
  drawn.dataset.open=part(/<section [^>]*data-open="(\w+)"/);kicker.textContent=part(/<span class="tree-kicker">([^<]*)<\/span>/);text.textContent=part(/<\/h2><p>([^<]*)<\/p>/);join.innerHTML=part(/<a class="btn tree-join"[^>]*>(.*?)<\/a>/);
  box.innerHTML=part(/data-tree-meta[^>]*>([^]*?)<\/div>/);drawn.words=()=>[kicker.textContent,text.textContent,join.innerHTML];box.closest=()=>drawn;c.get('communityTreeBannerLoad')();
 };
 return {asked,server,settled,leave,app,window,document,timers,route,text:c.get('communityText'),auth:c.get('AUTH'),season:c.get('treeSeason'),language(code){c.context.lang=code;},
  open:()=>show('[data-tree-meta]',banner),tree:()=>show('.tree-page',c.get('pages').tree),
  pass:async ms=>{const until=now+ms;for(;;){const [id,next]=[...timers].filter(([,timer])=>timer.at<=until).sort((a,b)=>a[1].at-b[1].at)[0]??[];if(!next)break;now=next.at;timers.delete(id);next.fn();await settled();}now=until;}};
}
const count=box=>box.innerHTML.match(/<b [^>]*>(\d+)<\/b>/)?.[1];
// What decides where the banner's line breaks: the widest texts its first two places are made for, with the number's own in
// them, and that the third is there. What stands in the places does not.
const places=box=>{const all=box.innerHTML.match(/^<span data-widest="([^"]*)"><span>[^<]*<b data-widest="(\d+)">.*?<\/b>[^<]*<\/span><\/span><span data-widest="([^"]*)"><span>[^<]*<\/span><\/span><span class="tree-last">.*<\/span>$/);assert.ok(all,box.innerHTML);return all.slice(1);};
// What is read in the two of them, a bar as three dots.
const said=box=>[...box.innerHTML.matchAll(/<span data-widest="[^"]*"><span>(.*?)<\/span><\/span>/g)].map(([,words])=>words.replace(/<i class="tocome".*?<\/i><\/i>/,'…').replace(/<[^>]*>/g,''));
// Of the closed tree the greeting is read in place of the days; the open one has it in their place only, unseen.
const greets=box=>/<\/span><\/span><span>Happy New Year!<\/span><span class="tree-last">/.test(box.innerHTML);
// What stands with 0, 1, 2, 4, 5, 21, 22 and 25 in every language, written out: the forms of "ornament" and those of "day"; where
// they stand in the banner's line, and under the numbers of the tree's page.
const NUMBERS=[0,1,2,4,5,21,22,25],SAID={
 en:['ornaments ornament ornaments ornaments ornaments ornaments ornaments ornaments','days day days days days days days days','{n} {o}','{n} {d} until New Year','{o}','{d} to decorate'],
 ru:['игрушек игрушка игрушки игрушки игрушек игрушка игрушки игрушек','дней день дня дня дней день дня дней','{n} {o}','{n} {d} до Нового года','{o}','{d} — украшаем'],
 uk:['іграшок іграшка іграшки іграшки іграшок іграшка іграшки іграшок','днів день дні дні днів день дні днів','{n} {o}','{n} {d} до Нового року','{o}','{d}, щоб прикрасити'],
 pl:['ozdób ozdoba ozdoby ozdoby ozdób ozdób ozdoby ozdób','dni dzień dni dni dni dni dni dni','{n} {o}','{n} {d} do Nowego Roku','{o}','{d} na dekorowanie'],
 sr:['украса украс украса украса украса украс украса украса','дана дан дана дана дана дан дана дана','{n} {o}','{n} {d} до Нове године','{o}','{d} за украшавање'],
 de:['Anhänger Anhänger Anhänger Anhänger Anhänger Anhänger Anhänger Anhänger','Tage Tag Tage Tage Tage Tage Tage Tage','{n} {o}','{n} {d} bis Neujahr','{o}','{d} zum Schmücken'],
 fr:['décoration décoration décorations décorations décorations décorations décorations décorations','jour jour jours jours jours jours jours jours','{n} {o}','{n} {d} avant le Nouvel An','{o}','{d} pour décorer'],
 'pt-BR':['enfeite enfeite enfeites enfeites enfeites enfeites enfeites enfeites','dia dia dias dias dias dias dias dias','{n} {o}','{n} {d} até o Ano Novo','{o}','{d} para decorar'],
 // One form, and in Korean the number stands within the words.
 ko:['','','장식 {n}개','새해까지 {n}일 남음','장식','장식 기간 남은 일수'],
 zh:['','','{n} 件装饰品','{n} 天后迎来新年','装饰品','天内可装饰']
},LANGS=Object.keys(SAID);
// The four phrases of a language for one of the numbers: the banner's two and the page's two.
const phrases=(lang,n)=>{const [ornaments,days,...all]=SAID[lang],form=words=>words.split(' ')[NUMBERS.indexOf(n)];return all.map(phrase=>phrase.replace('{n}',n).replace('{o}',form(ornaments)).replace('{d}',form(days)));};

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
 page.server.answer=()=>({...summary(21,{items:['Dan','Eve','Fay','Gus'].map((name,i)=>hung(9-i,name))}),ornaments:[],next:null,mine:null});
 page.tree();await page.settled();page.leave();
 assert.deepEqual(page.asked,['/community/tree-summary','/community/tree']);
 const box=page.open();await page.settled();assert.equal(count(box),'21');assert.equal(page.asked.length,2);
 assert.match(box.innerHTML,/Recent: Dan, Eve, Fay<\/span>/,'the last three of them');
});
test('a closed tree is asked for once',async()=>{
 const page=await home(Date.UTC(2027,0,5));page.server.answer=()=>summary(40,{open:false});
 const box=page.open();await page.settled();
 assert.equal(count(box),'40');assert.ok(greets(box));
 await page.pass(3600000);assert.equal(page.asked.length,1);
});
// The home page of the new design as its own code draws it at a moment: `open` after another page, `again` over the one that
// stands. Both give the parts of its first block, in their order; `asked` are the requests the banner made, `timers` its own.
async function homeBlock(modern=true){
 const page=smallDocument('<div id="app"></div>'),app=page.querySelector('#app'),asked=[],timers=[];let now=0;page.documentElement.dataset.designDefault='classic';
 const c=await client({document:page,Date:class extends Date{static now(){return now;}},fetcher:async url=>{asked.push(new URL(url,'https://w3battle.net').pathname);return {ok:false,status:503,json:async()=>({})};},setTimeout:(run,ms)=>timers.push(ms),AbortController,MutationObserver:class{observe(){}disconnect(){}}});
 c.context.window.W3_NEW_DESIGN=modern;await settle();
 const again=at=>{now=at;app.innerHTML=c.get('d2HomeShell')();return app.querySelector('.d2intro').parentNode.children.map(part=>part.className);};
 return {again,open:at=>{app.innerHTML='<main class="page"></main>';return again(at);},
  async load(){asked.length=timers.length=0;await c.get('communityTreeBannerLoad')();await settle();return {asked:[...asked],timers:timers.length};}};
}
// The first moment of a season's tree and the first one after its holidays, January 9, both by Moscow time.
const comes=year=>Date.UTC(year,9,31,21),leaves=year=>Date.UTC(year+1,0,8,21),WITH=['d2intro','community-tree-banner','d2streams'],WITHOUT=['d2intro','d2streams'];
test('the tree\'s banner is on the home page from November 1 to January 8, by Moscow time, and in the new design alone',async()=>{
 const page=await homeBlock(),classic=await homeBlock(false);
 for(const year of [2026,2027])for(const [at,parts] of [[comes(year)-1,WITHOUT],[comes(year),WITH],[Date.UTC(year,11,31,21),WITH],[leaves(year)-1,WITH],[leaves(year),WITHOUT],[Date.UTC(year+1,6,15),WITHOUT]]){
  assert.deepEqual(page.open(at),parts,new Date(at).toISOString());assert.deepEqual(classic.open(at),WITHOUT);
 }
});
test('a home page without the banner asks for nothing of the tree and sets no timer for it',async()=>{
 const page=await homeBlock();
 page.open(leaves(2026)-1);assert.deepEqual(await page.load(),{asked:['/community/tree-summary'],timers:1});
 page.open(leaves(2026));assert.deepEqual(await page.load(),{asked:[],timers:0});
});
test('a home page drawn again where it stands neither loses the banner nor gets one; the next opening goes by the day',async()=>{
 const page=await homeBlock();
 assert.deepEqual(page.open(leaves(2026)-1),WITH);assert.deepEqual(page.again(leaves(2026)),WITH);assert.deepEqual(page.open(leaves(2026)),WITHOUT);
 assert.deepEqual(page.open(comes(2027)-1),WITHOUT);assert.deepEqual(page.again(comes(2027)),WITHOUT);assert.deepEqual(page.open(comes(2027)),WITH);
});
test('the banner says what it can without the tree\'s numbers, and its line breaks in the same places whatever comes',async()=>{
 const now=Date.UTC(2026,11,10,12),names=(...all)=>all.map(name=>({tag:name+'#1234'}));
 for(const lang of LANGS){
  const page=await home(now);page.language(lang);let answer=later(page);const box=page.open(),waiting=places(box);
  assert.deepEqual(said(box),[phrases(lang,5)[0].replace('5','…'),phrases(lang,22)[1]],lang+': the days left are known');
  assert.match(box.innerHTML,/<b data-widest="444"><span><i class="tocome"[^]*<span class="tree-last"><span>[^<]*<i class="tocome"/,lang+': a bar for the number and one for the names');
  answer(summary(7));await page.settled();assert.deepEqual(places(box),waiting,lang);assert.doesNotMatch(box.innerHTML,/tocome/);
  for(const more of [summary(999,{items:names('Longestname1','Longestname2','Longestname3')}),summary(0,{items:[]})]){
   page.server.answer=()=>more;await page.pass(61000);assert.equal(count(box),String(more.total));assert.deepEqual(places(box),waiting,lang);
  }
  assert.match(box.innerHTML,/<span class="tree-last"><\/span>$/,lang+': nobody yet, and nothing drawn in their place');
  page.leave();const without=await home(now);without.language(lang);without.server.answer=()=>null;
  const none=without.open();await without.settled();assert.deepEqual(places(none),waiting,lang+': no answer');assert.equal(said(none)[0],phrases(lang,5)[0].replace('5','—'));assert.doesNotMatch(none.innerHTML,/tocome/);
 }
});
test('the words beside the numbers of the tree are in the form the number asks for, in ten languages, and in a place for the widest',async()=>{
 const now=Date.UTC(2026,11,10,12);
 for(const lang of LANGS){
  // An answer for each number: so many ornaments, and so many days left.
  const page=await home(now),answer=n=>{page.server.answer=()=>tree({total:n,closes:now+n*86400000});};page.language(lang);
  answer(0);const box=page.open();await page.settled();
  for(const n of NUMBERS){
   answer(n);await page.pass(61000);assert.deepEqual(said(box),phrases(lang,n).slice(0,2),lang);
   const [hung,number,left]=places(box);assert.equal(number,'444');
   assert.ok(hung.split('\n').includes(said(box)[0].replace(n,444)),`${lang}: "${said(box)[0]}" in "${hung}"`);assert.ok(left.split('\n').includes(said(box)[1].replace(n,44)),`${lang}: "${said(box)[1]}" in "${left}"`);
   // What stands there from the first minute of the year: wider than the days in Polish and Korean.
   assert.ok(left.split('\n').includes(page.text('С Новым годом!','Happy New Year!')),lang+': the greeting has its place under the days');
  }
  answer(0);const shown=page.tree(),under=()=>['word','deadline'].map(name=>shown.querySelector(`[data-tree-${name}]`).textContent);await page.settled();
  for(const n of NUMBERS){answer(n);await page.pass(3000);assert.deepEqual(under(),phrases(lang,n).slice(2),`${lang}, ${n}`);}
  const widest=page.app.innerHTML.match(/<b data-tree-total data-widest="444">…<\/b><small data-tree-word data-widest="([^"]*)">/)[1].split('\n');
  for(const n of NUMBERS)assert.ok(widest.includes(phrases(lang,n)[2]),`${lang}: the word for ${n} in "${widest}"`);
 }
});
test('the closed tree is drawn closed from the first frame, and one that closes on an open page keeps the banner\'s height',async()=>{
 const january=await home(Date.UTC(2027,0,5)),answer=later(january),closed=january.open(),words=closed.banner.words();
 assert.deepEqual(words,['NEW YEAR TREE · 2026','Thanks to everyone for the ornaments and wishes. The next tree opens on November 1.','View the tree →']);assert.ok(greets(closed));
 answer(summary(40,{open:false}));await january.settled();
 assert.deepEqual(closed.banner.words(),words);assert.equal(closed.banner.style.minHeight,undefined,'nothing in it has changed');
 // The last minute of the year by Moscow time, and the first.
 const page=await home(Date.UTC(2026,11,31,20,59,30)),box=page.open();await page.settled();const open=box.banner.words();
 assert.match(open[0],/DECEMBER 31/);assert.match(open[1],/^Hang your ornament/);assert.match(open[2],/^Decorate the tree/);assert.equal(box.banner.style.minHeight,undefined);
 page.server.answer=()=>summary(20,{open:false});await page.pass(61000);
 assert.deepEqual(box.banner.words(),words);assert.ok(greets(box));assert.equal(box.banner.style.minHeight,'606.4px');
 // A visitor whose clock is a month ahead is told that the tree is open.
 const wrong=await home(Date.UTC(2027,0,5)),shown=wrong.open();await wrong.settled();
 assert.deepEqual(shown.banner.words(),open);assert.equal(greets(shown),false);assert.match(said(shown)[1],/^\d+ days until New Year$/);
});
test('a home page without the tree\'s numbers says so and soon tries again',async()=>{
 const page=await home();page.server.answer=()=>null;
 const box=page.open();await page.settled();assert.match(box.innerHTML,/temporarily unavailable/);
 await page.pass(3000);assert.equal(page.asked.length,2);
 await page.pass(5999);assert.equal(page.asked.length,2);
 page.server.answer=()=>summary(20);await page.pass(1);assert.equal(page.asked.length,3);assert.equal(count(box),'20');
 // Numbers on the page stay there however long the later requests fail; ones too old for a new drawing are not put in it.
 page.server.answer=()=>null;await page.pass(15*60000);assert.ok(page.asked.length>12);assert.equal(count(box),'20');assert.doesNotMatch(box.innerHTML,/unavailable/);
 page.leave();
 const late=page.open();await page.settled();assert.equal(count(late),undefined);assert.match(late.innerHTML,/temporarily unavailable/);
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
 assert.match(editor(shown).innerHTML,/Sign in to decorate/);assert.deepEqual(shown.querySelector('.tree-scene').attributes,{role:'group',tabindex:'0','aria-label':'Choose an ornament position. Arrow keys to move, Enter to select.'});
 assert.deepEqual(pageWords(shown),OPEN_PAGE);
});
// The words of the tree's page that change with the season.
const pageWords=page=>['.eyebrow','.tree-page-header p','.tree-stage-hint'].map(place=>page.querySelector(place).textContent),header=page=>page.querySelector('.tree-page-header');
const OPEN_PAGE=['Decorate until December 31','Hang an ornament and leave a wish. Our tree lights up with the whole community on New Year’s Eve.','Select a branch to place your ornament'];
const CLOSED_PAGE=['New Year tree · 2026','Thanks to everyone for the ornaments and wishes. Our tree shines for the whole community.','Select an ornament to read its wish'];
test('the page of the tree says of the closed one that it is closed, also when the year turns while it is open, and its header keeps its height',async()=>{
 const january=await home(Date.UTC(2027,0,5)),answer=later(january),closed=january.tree();
 assert.deepEqual(pageWords(closed),CLOSED_PAGE);assert.deepEqual(closed.querySelector('.tree-scene').attributes,{});assert.equal(closed.dataset.open,false);
 answer(tree({open:false}));await january.settled();assert.deepEqual(pageWords(closed),CLOSED_PAGE);assert.equal(header(closed).style.minHeight,undefined,'nothing in it has changed');
 const page=await home(Date.UTC(2026,11,31,20,59,30));page.server.answer=()=>tree();const shown=page.tree();await page.settled();
 assert.deepEqual(pageWords(shown),OPEN_PAGE);await page.pass(3000);assert.equal(header(shown).style.minHeight,undefined);assert.equal(shown.dataset.open,true);
 page.server.answer=()=>tree({open:false});await page.pass(30000);
 assert.deepEqual(pageWords(shown),CLOSED_PAGE);assert.equal(header(shown).style.minHeight,'606.4px');assert.deepEqual(shown.querySelector('.tree-scene').attributes,{});assert.equal(shown.dataset.open,false);
});
test('a closed tree calls nobody to decorate it, on the home page and on its own, in ten languages',async()=>{
 // All the calls there are: the banner's three, the page's three, those of the tree itself and of the empty list, a guest's and a player's.
 const CALLS=[['ВМЕСТЕ · УКРАШАЕМ ДО 31 ДЕКАБРЯ','TOGETHER · DECORATE UNTIL DECEMBER 31'],['Повесь свою игрушку и оставь пожелание. В новогоднюю ночь ёлка засияет вместе со всеми участниками.','Hang your ornament and leave a wish. Our tree lights up with the community on New Year’s Eve.'],['Украсить ёлку','Decorate the tree'],
  ['Украшаем до 31 декабря',OPEN_PAGE[0]],['Повесь свою игрушку и оставь пожелание. В новогоднюю ночь ёлка засияет со всем сообществом.',OPEN_PAGE[1]],['Нажмите на ветку, чтобы выбрать место',OPEN_PAGE[2]],
  ['Выберите место для игрушки. Стрелки — перемещение, Enter — выбор.','Choose an ornament position. Arrow keys to move, Enter to select.'],['Пока никого — будьте первым!','No ornaments yet — be the first!'],['Войти и украсить','Sign in to decorate'],['Повесить игрушку','Hang ornament']];
 for(const lang of LANGS)for(const open of [true,false]){
  const page=await home(open?undefined:Date.UTC(2027,0,5)),said=[];page.language(lang);page.server.answer=()=>tree({open,total:0,items:[]});
  const box=page.open();said.push(box.innerHTML,...box.banner.words());await page.settled();said.push(box.innerHTML,...box.banner.words());
  for(const user of [null,{battletag:'Alice#1234'}]){page.auth.user=user;const shown=page.tree();said.push(page.app.innerHTML,shown.texts());await page.settled();said.push(shown.texts());page.leave();}
  for(const call of CALLS.map(([ru,en])=>page.text(ru,en)))assert.equal(said.some(text=>text.includes(call)),open,`${lang}, ${open?'open':'closed'}: ${call}`);
 }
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
