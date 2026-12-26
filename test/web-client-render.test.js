import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client, modules, settle } from './web-client-helpers.js';

test('the main font is named once, when all of its files are here', async () => {
  const open=async (lang,{design='classic',wide=true,fonts=true,held=null}={})=>{
    const page={held,root:{dataset:{fonts:'wait'},classList:{contains:name=>name==='new-design'&&design==='new'}},files:[]};
    const code=await modules(['00-font-loading.js'],{lang,store:{get:()=>page.held,set:(_,value)=>{page.held=value;}},matchMedia:()=>({matches:wide}),scrollY:0,setTimeout:(callback,ms)=>{page.late=callback;page.ms=ms;},
      document:{documentElement:page.root,
        fonts:fonts&&{load:(font,text)=>new Promise((come,fail)=>page.files.push({font,text,come,fail}))}}});
    page.before=page.files.length;code.get('mainFont')();return page;
  };
  const settled=()=>new Promise(resolve=>setImmediate(resolve));
  for(const [lang,...letters] of [['ru','a','я'],['uk','a','я'],['sr','a','я'],['pl','a','ł'],['en','a'],['de','a']]) {
    const page=await open(lang);
    assert.deepEqual(page.files.map(file=>file.font+' '+file.text),
      ['400','500','600','700'].flatMap(weight=>letters.map(text=>weight+' 16px "W3Battle Sans" '+text)),lang);
    assert.equal(page.root.dataset.fonts,'wait');
    page.files.slice(1).forEach(file=>file.come());await settled();assert.equal(page.root.dataset.fonts,'wait');
    assert.equal(page.before,0,'nothing is asked for before the page is drawn');assert.equal(page.held,null);
    page.files[0].come();await settled();assert.equal('fonts' in page.root.dataset,false);assert.ok(page.held);
  }
  const again=await open('ru',{held:'1'});
  assert.equal(again.before,8,'a visitor who holds the files is not shown the stand-in first');assert.equal(again.files.length,8,'and asks once');
  const broken=await open('ru');
  broken.files[0].fail(Error('no file'));await settled();assert.equal('fonts' in broken.root.dataset,false);assert.equal(broken.held,null);
  const slow=await open('uk');
  assert.equal(slow.ms,3000);slow.late();assert.equal('fonts' in slow.root.dataset,false);
  for(const without of [{design:'new'},{wide:false}]) {
    const page=await open('ru',without);
    assert.deepEqual([...new Set(page.files.map(file=>file.font.slice(0,3)))],['400','600','700'],'no menu of weight 500 there');
  }
  const old=await open('ru',{fonts:false});
  assert.equal('fonts' in old.root.dataset,false,'a browser that cannot tell when a font has come names it at once');
});

test('original player templates carry explicit escaped player labels in every surface', async () => {
  const c=await client(), tag='Known<&"#123', p={tag,cc:'FR',rank:1,mmr:1500,wins:1,losses:0,wr:100,games:1,slot:0,place:1,bonus:[]};
  const m={id:'m',num:1,start:'2026-10-01T00:00:00Z',status:'validated',winner:0,players:[p]};
  const renderings=[
    c.get('playerCell')(p), c.get('matchCard')(m), c.get('histCell')(m,p,tag),
    c.get('rivalTable')([{tag,n:1,up:1,down:0}]), c.get('fwho')(tag),
    c.get('adWho')(tag), c.get('tname')(tag),
    c.get('chatMsg')({bt:tag,id:1,at:Date.now(),text:'<script>alert(1)</script>'})
  ];
  for(const html of renderings) {
    assert.match(html,/data-player-tag="Known&lt;&amp;&quot;#123"/);
    assert.doesNotMatch(html,/<script>/);
  }
});
test('BBCode escapes active content and disallows script links', async () => {
  const c=await client(), bb=c.get('bb');
  for(const text of ['<img src=x onerror=alert(1)>','[url=javascript:alert(1)]click[/url]','[url]javascript:alert(1)[/url]']) {
    const html=bb(text);
    assert.doesNotMatch(html,/<img|href="javascript:/i);
  }
  assert.match(bb('[b]Bold[/b]'),/<strong>Bold<\/strong>/);
  assert.match(bb('[url=https://example.com]Link[/url]'),/rel="noopener nofollow ugc"/);
});
test('admin and tournament mutations carry the version that was viewed', async () => {
  const c=await client();
  c.get('rememberRevision')('streamers',{revision:2});
  assert.equal(c.get('withRevision')('streamers',{list:[]}).revision,2);
  assert.equal(c.get('withRevision')('streamers',{revision:1}).revision,1);
  assert.equal(c.get('withRevision')('legacy',{list:[]}).revision,undefined);
  assert.match(c.get('revisionError')(Error('revision_conflict')),/Reload/);
});
test('unconfigured prizes have no fictional fallback', async () => {
  const c=await client();
  assert.equal(c.get('prizeInfo')(1,0).text,'');
  assert.doesNotMatch(c.get('prizeBody')(1,0),/3000|N prize|500/);
});

test('season leader cards use qualified standings and configured rewards only', async () => {
  const c=await client(), render=c.get('seasonLeaderCards');
  const players=Array.from({length:4},(_,i)=>({tag:i===0?'First<&"#123':'Player'+i+'#123',rank:i+1,pts:1800-i*25,games:10,wins:7}));
  const html=render({q:players,lpOf:()=>undefined},0);
  assert.equal((html.match(/class="season-leader p/g)||[]).length,3);
  assert.match(html,/First&lt;&amp;&quot;#123/);
  assert.match(html,/>1800<\/b>/);
  assert.doesNotMatch(html,/Player3|season-leader-reward/);
  assert.doesNotMatch(render({q:[],lpOf:()=>undefined},0),/class="season-leader p/);
  c.run('SPZ.data={"2026-Q4":[{text:"Winner trophy",skin:"",note:""}]}');
  assert.match(render({q:players,lpOf:()=>undefined},0),/Winner trophy/);
});

test('navigation pool selection applies only valid sources in the new design', async () => {
  const location={origin:'https://w3battle.net',pathname:'/ladder',search:'?game=survival-chaos&pool=w3c',hash:''};
  const c=await client({location});
  c.run('window.W3_NEW_DESIGN=true');
  c.get('navigationPool')('ladder');
  assert.equal(c.get('POOL.cur'),'w3c');assert.equal(c.get('SV.pool'),'w3c');
  location.search='?pool=ladder';c.run('MF.kind="custom";MF.page=3');c.get('navigationPool')('matches');
  assert.equal(c.get('POOL.cur'),'ladder');assert.equal(c.get('MF.kind'),'games');assert.equal(c.get('MF.page'),1);
  location.search='?pool=invalid';c.get('navigationPool')('ladder');assert.equal(c.get('POOL.cur'),'ladder');
  location.search='?pool=w3c';c.run('window.W3_NEW_DESIGN=false');c.get('navigationPool')('matches');assert.equal(c.get('POOL.cur'),'ladder');
});

test('platform links omit the default game and navigate with the requested pool', async () => {
  let target;
  const c=await client({location:{origin:'https://w3battle.net',pathname:'/',search:'?game=survival-chaos',hash:''},history:{pushState:(_s,_t,url)=>target=url},Event:class {}});
  c.run('window.W3_NEW_DESIGN=true;window.dispatchEvent=()=>{}');
  c.get('nav')('/matches?pool=w3c');
  assert.equal(target,'/matches?pool=w3c');
});

test('explicit empty and note-only seasonal prizes override defaults until reset', async () => {
  const c=await client();
  c.run('SPZ.data={default:[{text:"Default trophy"}],"2026-Q4":[{text:"",skin:"",note:"No cash prize"}]}');
  assert.equal(c.get('prizeInfo')(1,0).text,'');
  assert.match(c.get('prizeBody')(1,0),/No cash prize/);
  assert.doesNotMatch(c.get('prizeBody')(1,0),/Default trophy/);
  c.run('delete SPZ.data["2026-Q4"]');
  assert.equal(c.get('prizeInfo')(1,0).text,'Default trophy');
});

test('unverified stream platforms remain unknown beside verified Twitch status', async () => {
  const c=await client();
  c.run('loadStreams=async()=>({unknown:false,streams:[{platform:"twitch",channel:"one",url:"https://www.twitch.tv/one",name:"One",live:false,unknown:false},{platform:"youtube",url:"https://www.youtube.com/@two",name:"Two",live:false,unknown:true}]})');
  const box={innerHTML:'',querySelector:()=>null};
  await c.get('streamsPanel')(box);
  assert.ok(box.innerHTML.includes(`>${c.get('t')('str.unknown')}</span></span>`));
  assert.ok(box.innerHTML.includes(`>${c.get('t')('str.offline')}</span></span>`));
});

test("a live stream is played once the visitor has done something on the page, and at its button before that", async () => {
  const c=await client();
  c.run('loadStreams=async()=>({unknown:false,streams:[{platform:"twitch",channel:"one",url:"https://www.twitch.tv/one",name:"One",live:true,viewers:7,title:"Game",thumb:"https://static-cdn.jtvnw.net/previews-ttv/live_user_one-640x360.jpg"},{platform:"twitch",channel:"two",url:"https://www.twitch.tv/two",name:"Two",live:false}]})');
  // The stage has the player's box, as the page was drawn with it (strPanel).
  c.run('STR.high=!0');
  const box={innerHTML:'',querySelector:()=>null};
  await c.get('streamsPanel')(box);
  assert.doesNotMatch(box.innerHTML,/<iframe/,'the page opens without the player');
  assert.match(box.innerHTML,/class="strplayer strcover on strwait" style="background-image:url\(/,'the stream is its picture, in the box of the player');
  assert.match(box.innerHTML,/data-strplay/);
  // The visitor's first action.
  c.get('strWake')();
  await c.get('streamsPanel')(box);
  assert.match(box.innerHTML,/<iframe src="https:\/\/player\.twitch\.tv\/\?channel=one&[^"]*muted=true&autoplay=true"/);
  // The action itself changes only the picture for the player: the arrows and the list keep their elements,
  // so a first tap on one of them is not lost.
  const acted=await client();
  acted.run('loadStreams=async()=>({unknown:false,streams:[{platform:"twitch",channel:"one",url:"https://www.twitch.tv/one",name:"One",live:true},{platform:"twitch",channel:"two",url:"https://www.twitch.tv/two",name:"Two",live:false}]})');
  acted.run('STR.high=!0');
  const stage={innerHTML:'',classList:{toggle(){}}},drawn={innerHTML:'',querySelector:selector=>drawn.innerHTML&&selector==='.strstage'?stage:null};
  await acted.get('streamsPanel')(drawn);
  const before=drawn.innerHTML;
  acted.run('STR.awake=!0');
  await acted.get('streamsPanel')(drawn,'stage');
  assert.match(stage.innerHTML,/^<div class="strplayer"><iframe src="https:\/\/player\.twitch\.tv\/\?channel=one&/);
  assert.equal(drawn.innerHTML,before);
  // Before any action its button plays it; a channel that is not live waits for its own button, as before.
  const quiet=await client();
  quiet.run('loadStreams=async()=>({unknown:false,streams:[{platform:"twitch",channel:"one",url:"https://www.twitch.tv/one",name:"One",live:true},{platform:"twitch",channel:"two",url:"https://www.twitch.tv/two",name:"Two",live:false}]})');
  quiet.run('STR.high=!0');
  await quiet.get('streamsPanel')(box);
  assert.doesNotMatch(box.innerHTML,/<iframe/);
  quiet.run('STR.play="twitch:one"');
  await quiet.get('streamsPanel')(box);
  assert.match(box.innerHTML,/<iframe src="https:\/\/player\.twitch\.tv\/\?channel=one&/);
  quiet.run('STR.play=!1; STR.sel="twitch:two"; STR.awake=!0');
  await quiet.get('streamsPanel')(box);
  assert.doesNotMatch(box.innerHTML,/<iframe/);
  assert.doesNotMatch(box.innerHTML,/strwait/,'only a live stream waits for the visitor');
});

// The panel with its poll and the answers it waits for. The card and the list stay the same elements until the whole
// panel is written anew: `panels` and `cards` count how often each was written.
async function streamers() {
  const asked=[],made={asked};
  const element=count=>{let html='';return {classList:{toggle(){}},children:['one','two'],get innerHTML(){return html;},set innerHTML(value){html=value;made[count]=(made[count]||0)+1;}};};
  made.box=()=>{const box=element('panels'),card=element('cards'),list=element('lists');
    return Object.defineProperties({isConnected:true,card,list,querySelectorAll:()=>[],querySelector:selector=>box.innerHTML&&{'.strstage':card,'.strlist':list}[selector]||null},
      {innerHTML:{get:()=>box.innerHTML,set:value=>{box.innerHTML=value;}}});};
  // On a computer the stage has the player's box whatever it shows.
  const c=await client({matchMedia:query=>({matches:/min-width: 1001px/.test(query),addEventListener(){}}),setInterval:(run,ms)=>{if(ms===90000)made.poll=run,made.polls=(made.polls||0)+1;return 1;},fetcher:url=>/\/streams\/list/.test(url)
    ?new Promise(resolve=>asked.push(answer=>resolve({ok:true,status:200,json:async()=>answer})))
    :Promise.resolve({ok:false,status:503,json:async()=>({})})});
  // The page is drawn with the panel in it, and then the panel is brought up to date.
  made.c=c,made.draw=(box,...rest)=>{box.innerHTML||=c.get('strPanel')();return c.get('streamsPanel')(box,...rest);},made.t=c.get('t');
  // What the card says. The words that only keep the place for it are not read out (aria-hidden).
  made.says=part=>/<span class="str(?:title|live)">([^<]*)</.exec(part.innerHTML)[1];
  made.answer=async(live,unknown=false)=>{asked.at(-1)({unknown,streams:[{platform:'twitch',channel:'one',url:'https://www.twitch.tv/one',live,unknown},
    {platform:'twitch',channel:'two',url:'https://www.twitch.tv/two',live:false,unknown}]});await settle();};
  return made;
}

test('the list of the streamers scrolls, and never the picture of the stream with it', async () => {
  // A scroll bar beside the 16:9 picture makes it lower. Then all fits without the bar, and at every layout it came or went.
  const s=await streamers(),box=s.box();
  s.draw(box);await settle();await s.answer(true);
  assert.match(s.c.get('strPanel')(),/^<div class="strstage strhigh"><div class="strplayer strcover on strwait"[^]*<\/div>\s*<div class="strmore"><div class="strlist">[^]*<\/div><p class="muted small strjoin">[^<]+<\/p><\/div>$/);
  const styles=await fs.readFile(new URL('../web/styles/integration.css',import.meta.url),'utf8');
  const rule=name=>styles.match(new RegExp('html\\.d2:not\\(\\.new-design\\) \\.d2hero \\.'+name+' \\{([^}]*)\\}'))[1];
  assert.match(rule('strpanel'),/ overflow: hidden;/);
  assert.match(rule('strmore'),/ overflow-y: auto;/);
});

test("the ladder's rewards are as wide as the window gives them, whatever the letters beside them need", async () => {
  // Beside a column as wide as its text they changed their width with the main font, and a card went to another row.
  const styles=await fs.readFile(new URL('../web/styles/integration.css',import.meta.url),'utf8');
  const columns=[...styles.matchAll(/\.lhead \{[^}]*grid-template-columns: ?([^;]+);/g)].map(rule=>rule[1]);
  assert.equal(columns.length,4,'the halves, one column on phones, the wide windows, the new design');
  for(const given of columns)assert.doesNotMatch(given,/auto|content/);
});

test("the shield beside a player's name has a role, for a plain span is not read by its label", async () => {
  const c=await client({fetcher:async url=>/\/chat\/users/.test(url)?{ok:true,json:async()=>({users:[{bt:'First#1'}]})}:{ok:false,status:503,json:async()=>({})}});
  await c.run('loadRegistered()');await settle();
  for(const [tag,kind] of [['First#1','ok'],['Second#2','no']])
    assert.match(c.run('regBadge')(tag),new RegExp('^<span class="vb '+kind+'" role="img" title="([^"]+)" aria-label="\\1">'));
});

test('a page that is opened asks for the streamers once, though it is drawn twice before the answer', async () => {
  const s=await streamers(),first=s.box(),second=s.box();
  s.draw(first),s.draw(second),first.isConnected=false;
  await settle();
  assert.equal(s.asked.length,1);
  await s.answer(true);
  assert.equal(first.card.innerHTML,'');
  assert.match(second.card.innerHTML,/strwait/);
  // The poll asks anew, also when the question before it is still without an answer.
  s.poll();await settle();
  assert.equal(s.asked.length,2);
  s.poll();await settle();
  assert.equal(s.asked.length,3);
});

test('the card of the chosen streamer says what the last answer says, and only a known end stops a stream that plays', async () => {
  const s=await streamers(),box=s.box(),poll=async(...answer)=>{s.poll();await settle();await s.answer(...answer);};
  s.draw(box);await settle();await s.answer(false,true);
  assert.equal(s.says(box.card),s.t('str.unknownLead'));
  await poll(false);
  assert.equal(s.says(box.card),s.t('str.offlineLead'),'the visitor has done nothing, and the card is right all the same');
  assert.ok(box.list.innerHTML.includes(s.t('str.offline')));
  await poll(true);
  assert.match(box.card.innerHTML,/strcover on strwait/);
  s.c.run('STR.awake=!0');
  await s.draw(box,'stage');
  assert.match(box.card.innerHTML,/<iframe/);
  const cards=s.cards;
  await poll(true);
  await poll(false,true);
  assert.equal(s.cards,cards,'the player is the element it was');
  assert.ok(box.list.innerHTML.includes(s.t('str.unknown')),'while the list says that the state is not known');
  await poll(false);
  assert.equal(s.says(box.card),s.t('str.offlineLead'));
  assert.equal(s.panels,1,'the list keeps its place: the panel is written once');
});

test('a streamer pressed in the list is drawn at once, from the answer the list was drawn from', async () => {
  const s=await streamers(),box=s.box(),rows=['one','two'].map(channel=>({dataset:{strsel:'twitch:'+channel}}));
  box.querySelectorAll=selector=>selector==='[data-strsel]'?rows:[];
  s.draw(box);await settle();await s.answer(true);
  assert.match(box.card.innerHTML,/^<div class="strplayer strcover on strwait"/);
  // Older than a minute and a half, the list was asked for first. The new design opens the stage at the press: it had the stream of "one" in it.
  s.c.run('STR.at-=95000');
  rows[1].onclick();
  assert.ok(box.card.innerHTML.includes('<b>two</b>')&&s.says(box.card)===s.t('str.offlineLead'));
  assert.match(box.list.innerHTML,/<div class="strrow cur">[^]*twitch:two/);
  await settle();
  assert.equal(s.panels,1,'what scrolls is the element it was, so the list stays where the visitor has it');
  assert.deepEqual([s.asked.length,s.polls],[1,1],'nothing is asked for, and the next question comes when it would have');
});

test("the match history says nothing of a failure while its days are still read", async () => {
  const c=await client();
  // The first reading of a visit: the list may be an older copy, and the days are on their way.
  c.run('MS.stale=true; MS.refreshing=true; MS.done=false; MS.daysTotal=22; MS.daysLoaded=5');
  assert.equal(c.get('loadNote')(),'','no line above the filters that would leave again');
  assert.match(c.get('loadingNote')(),/^ · <span class="muted" id="loadnote">/,'the reading is told in the line of the count');
  // The reading ended with a day that could not be had.
  c.run('MS.refreshing=false; MS.done=true');
  assert.match(c.get('loadNote')(),/^<p class="note">/);
  assert.equal(c.get('loadingNote')(),'');
  c.run('MS.stale=false');
  assert.equal(c.get('loadNote')(),'');
});

test('the match history draws its race slots with the page, and they answer before the games have come', async () => {
  // Each part of the page by itself, with the buttons its markup has.
  const parts=new Map(), part=selector=>parts.get(selector)||parts.set(selector,{innerHTML:'',dataset:{designDefault:'classic'},style:{},
    setAttribute(){},removeAttribute(){},addEventListener(){},classList:{toggle(){},add(){},remove(){}},
    querySelectorAll(wanted){const name=wanted.slice(6,-1);
      return this[name]=[...this.innerHTML.matchAll(new RegExp(`data-${name}="([^"]*)"`,'g'))].map(found=>({dataset:{[name]:found[1]}}));}}).get(selector);
  const c=await client({document:{querySelector:part,querySelectorAll:()=>[],addEventListener(){},documentElement:part('html'),body:part('body'),hidden:false}});
  const opened=c.get('pages.matches')();
  assert.equal(c.run('MS.list'),null);
  assert.equal(part('#slots').slot.length,4);
  part('#slots').slot[1].onclick();
  const race=part('#pickwrap').race.find(button=>button.dataset.race);
  race.onclick();
  assert.deepEqual(c.run('MF.races.join()'),','+race.dataset.race+',,');
  assert.match(part('#slots').innerHTML,/data-slot="1"[^>]*>(?!<span class="ic blank">)/);
  await opened;
});

test('the complete guide is bundled and renders with the authoritative MMR rules', async () => {
  const c = await client();
  await c.get('pages.guide')();
  const html = c.context.document.querySelector('#app').innerHTML;
  for (const id of ['about','start','modes','gold','cmd','rating','credits']) assert.match(html,new RegExp('id="g-'+id+'"'));
  assert.match(html,/three equal stakes/);
  assert.doesNotMatch(html,/rating moves faster|onerror=|#\/shop/);
});
test('transport preserves original JSON fields and adds only a returned revision', async () => {
  const calls=[];
  const c=await client({fetcher:async(input,options)=>{
    calls.push({input,options});
    return {ok:true,json:async()=>({id:7,revision:4,list:[],players:[]})};
  }});
  await c.get('AAPI')('streamers');
  await c.get('AAPI')('streamers',{list:[{channel:'actual',platform:'twitch'}]});
  assert.deepEqual(JSON.parse(calls.at(-1).options.body),{list:[{channel:'actual',platform:'twitch'}],revision:4});
  await c.get('TAPI')('get?id=7');
  await c.get('TAPI')('result',{id:7,lobby:1,places:{'One#1':1},game:'42'});
  assert.deepEqual(JSON.parse(calls.at(-1).options.body),{id:7,lobby:1,places:{'One#1':1},game:'42',revision:4});
  assert.equal(new URL(calls.at(-1).input).searchParams.get('game'),'survival-chaos');
  assert.match(calls.at(-1).input,/\/tournaments\/result/);
});
test('unsafe streamer and replay URL schemes cannot become active links',async()=>{
  const c=await client();
  for(const url of ['javascript:alert(1)','data:text/html,test','vbscript:foo']) assert.equal(c.get('safeWebUrl')(url),'');
  assert.equal(c.get('safeWebUrl')('https://example.com/avatar.png'),'https://example.com/avatar.png');
});

test('account section links preserve the game and open the requested tab in either design',async()=>{
 for(const modern of [false,true]){
  let target;
  const c=await client({location:{origin:'https://w3battle.net',pathname:'/',search:'?game=survival-chaos',hash:''},history:{pushState:(_s,_t,url)=>target=url},Event:class{}});
  c.run('window.W3_NEW_DESIGN='+modern+';window.dispatchEvent=()=>{}');
  for(const tab of ['friends','wall','settings']){c.get('nav')('/me?tab='+tab);assert.equal(target,'/me?tab='+tab);}
 }
});

test('profile tab parameters are scoped to profiles even on reload or same-page navigation',async()=>{
 let target;
 const c=await client({location:{origin:'https://w3battle.net',pathname:'/',search:'?game=survival-chaos&tab=info',hash:''},history:{pushState:(_s,_t,url)=>target=url},Event:class{}});
 c.run('window.dispatchEvent=()=>{}');
 for(const path of ['/','/?tab=info','/members?tab=friends','/tree?tab=settings']){c.get('nav')(path);assert.equal(target,path.split('?')[0]);}
 const clean=c.get('cleanProfileTab');
 assert.equal(clean(new URL('https://w3battle.net/?tab=info&game=survival-chaos#chat')).href,'https://w3battle.net/?game=survival-chaos#chat');
 assert.equal(clean(new URL('https://w3battle.net/me?tab=friends')).search,'?tab=friends');
 assert.equal(clean(new URL('https://w3battle.net/player/One%23123?tab=wall')).search,'?tab=wall');
 assert.equal(clean(new URL('https://w3battle.net/me?tab=unknown')).search,'');
});

test('page URLs and sign-in returns omit only the default game, retaining meaningful parameters',async()=>{
 const location={origin:'https://w3battle.net',pathname:'/',search:'?game=survival-chaos&tab=info',hash:''};
 const c=await client({location});
 const clean=c.get('cleanPageUrl');
 assert.equal(clean(new URL('https://w3battle.net/?game=survival-chaos&tab=info#chat')).href,'https://w3battle.net/#chat');
 assert.equal(clean(new URL('https://w3battle.net/me?game=survival-chaos&tab=friends')).search,'?tab=friends');
 assert.equal(clean(new URL('https://w3battle.net/matches?game=survival-chaos&pool=w3c')).search,'?pool=w3c');
 assert.equal(clean(new URL('https://w3battle.net/?game=another-game')).search,'?game=another-game');
 assert.equal(c.get('loginUrl')(),'/auth/login?return=%2F');
 location.pathname='/me';location.search='?game=survival-chaos&tab=settings';
 assert.equal(c.get('loginUrl')(),'/auth/login?return=%2Fme%3Ftab%3Dsettings');
});

test('a late profile response cannot replace the homepage or restore a profile tab',async()=>{
 const c=await client({location:{origin:'https://w3battle.net',pathname:'/player/One%23123',search:''}});
 c.run('route.generation=1;let finishPlayer;loadPlayer=()=>new Promise(resolve=>{finishPlayer=resolve});loadMatches=async()=>[];loadLadder=async()=>[]');
 const pending=c.get('pages.player')('One#123');
 c.run('route.generation=2;location.pathname="/";app.innerHTML="Homepage";finishPlayer(null)');
 await pending;assert.equal(c.context.document.querySelector('#app').innerHTML,'Homepage');
});

test('new tier colors are vivid while saved colors and classic appearance stay unchanged',async()=>{
 const c=await client();
 c.run('window.W3_NEW_DESIGN=true');
 assert.match(c.get('tlLabel')({name:'S+',color:'#ff7f7f'}),/--tier-color:#ff4269/);
 assert.match(c.get('tlLabel')({name:'Custom',color:'#000000'}),/color:#ffffff/);
 assert.doesNotMatch(c.get('tlLabel')({name:'<img>',color:'red;position:fixed'}),/position:fixed|<img>/);
 c.run('window.W3_NEW_DESIGN=false');
 assert.match(c.get('tlLabel')({name:'S+',color:'#ff7f7f'}),/background:#ff7f7f/);
});
