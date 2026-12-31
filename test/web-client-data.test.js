import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client, modules, plain } from './web-client-helpers.js';
import { siteView } from '../src/export-site-view.js';

test('lobby MMR requires every roster member; zero is a real rating', async () => {
  const c = await client(), lobby = {players:[0,1,2,3].map(i => ({tag:'P#'+i}))};
  c.run('LB = [0,1,2].map(i => ({tag:"P#"+i, mmr:1500}))');
  assert.equal(c.get('lobbyMmr')(lobby), null);
  c.run('LB.push({tag:"P#3", mmr:0})');
  assert.equal(c.get('lobbyMmr')(lobby), 1125);
  c.run('LB[3].mmr = 1500');
  assert.equal(c.get('lobbyMmr')(lobby), 1500, 'no permanent average on the match object');
  assert.equal(c.get('lobbyMmr')({players:lobby.players.slice(0,3)}), null);
});

test('race and item means exclude missing places, including all-unknown input', async () => {
  const c = await client(), race = Object.keys(c.get('G').races)[0];
  const player = place => ({race, place, bonus:['bonus'], aura:'aura', ult:'ult', alive:null});
  const matches = [{hasStats:true, players:[player(2), player(null), player(4)]}];
  const stats = c.get('raceStats')(matches).R[race];
  assert.equal(stats.picks, 3);
  assert.equal(stats.place, 3);
  for (const kind of ['bonus', 'aura', 'ult']) assert.equal(c.get('itemStats')(matches, kind)[0].place, 3);
  const unknown = [{hasStats:true, players:[player(null)]}];
  assert.equal(c.get('raceStats')(unknown).R[race].place, null);
  assert.equal(c.get('itemStats')(unknown,'bonus')[0].place, null);
});

test('normalization preserves actual ties and unknown loser placements', async () => {
  const c = await client();
  const raw = {id:'match', status:'validated', created_at:'2026-10-01 12:00:00',
    players:[0,1,2,3].map(slot => ({slot,battletag:'P#'+slot,result:slot===0?'WIN':'LOSS'}))};
  const absent = c.get('normFull')(raw);
  assert.equal(absent.winner, 0);
  assert.deepEqual(plain(absent.players.map(p=>p.place)), [1,null,null,null]);
  raw.statistics = {status:'corroborated', winner_slot:0, duration_ms:600000,
    players:[{slot:0,place:1},{slot:1,place:2},{slot:2,place:2},{slot:3,place:4}]};
  assert.deepEqual(plain(c.get('normFull')(raw).players.map(p=>p.place)), [1,2,2,4]);
  raw.status = 'void';
  assert.equal(c.get('normFull')(raw).winner, null);
  raw.status = 'validated'; raw.statistics.winner_slot = 3;
  assert.equal(c.get('normFull')(raw).winner, 0, 'recorded winner remains authoritative');
});

test('ratings refresh after TTL and revision changes; three equal loss stakes remain exact', async () => {
  let now = 1000, requests = 0, asked = [], amount = -8.123, status = 'validated';
  const storage = new Map();
  const c = await modules(['10-data-09.js'], {
    MS:{revision:'r1'}, Date:class extends Date {static now(){return now;}},
    idb:{get:async k=>storage.get(k),set:async(k,v)=>storage.set(k,v)},
    getJSON:async url => {requests++; asked.push(url); return {json:async()=>({ratings:status==='validated'?Object.fromEntries(url.split('=')[1].split(',').map(id=>[id,
      Object.fromEntries([0,1,2,3].map(slot=>[slot,[1500,slot===0?-3*amount:amount]]))])):{}})};}
  });
  const load = c.get('loadRating');
  const first = await load('id');
  assert.deepEqual(plain([first[1][1],first[2][1],first[3][1]]), [-8.123,-8.123,-8.123]);
  assert.equal((await load('id'))[0][1], 24.369);
  assert.equal(requests,1);
  now += 60001; amount = -7.125;
  assert.equal((await load('id'))[1][1],-7.125);
  assert.equal(requests,2);
  c.context.MS.revision = 'r2'; amount = -6;
  assert.equal((await load('id'))[1][1],-6);
  assert.equal(requests,3);
  now += 60001; status = 'void';
  assert.equal(await load('id'),null);
  // Asked for together, they go in one request, 60 at most; those known already are not asked for.
  status = 'validated', asked.length = 0;
  const ids = Array.from({length:70},(_,i)=>'g'+i);
  assert.ok((await Promise.all(['id',...ids].map(load))).slice(1).every(r=>r[1][1]===-6));
  assert.deepEqual(asked.map(url=>url.split(',').length),[60,10]);
  assert.match(asked[0],/^\/v1\/ratings\?matches=g0,g1,/);
});

test('failed rating fetch is retriable and does not manufacture a rating', async () => {
  let ok = false;
  const c = await modules(['10-data-09.js'], {MS:{}, idb:{get:async()=>null,set:async()=>{}},
    getJSON:async()=>{if(!ok)throw new Error('HTTP 503');return {json:async()=>({ratings:{id:{0:[1500,1]}}})};}});
  assert.equal(await c.get('loadRating')('id'), null);
  ok = true;
  assert.equal((await c.get('loadRating')('id'))[0][1],1);
});

test('seasons: 0 until 30 November UTC, 1 «winter» from 1 December 03:00 Moscow; minimum three; server ranks survive', async () => {
  const c = await client();
  assert.equal(c.get('SEASON.MIN_GAMES'),3);
  assert.equal(c.get('seasonOf')(Date.parse('2026-11-30T21:00:00Z')),0);
  assert.equal(c.get('seasonOf')(Date.parse('2026-11-30T23:59:59.999Z')),0);
  assert.equal(c.get('seasonOf')(Date.parse('2026-12-01T00:00:00Z')),1);
  // After the last season listed it stays the current one: nothing breaks on 1 March.
  assert.equal(c.get('seasonOf')(Date.parse('2027-03-01T00:00:00Z')),1);
  assert.deepEqual(plain(c.get('seasonRange')(0)),{from:0,to:Date.parse('2026-12-01T00:00:00Z')});
  assert.deepEqual(plain(c.get('seasonRange')(1)),{from:Date.parse('2026-12-01T00:00:00Z'),to:Date.parse('2027-02-28T21:00:00Z')});
  assert.equal(c.get('seasonKey')(1),'S1');
  const players = [{tag:'A#1',pts:1600,games:3,rank:1},{tag:'B#2',pts:1600,games:3,rank:1},{tag:'C#3',pts:1550,games:2}];
  const ranked = c.get('rankSeason')(players);
  assert.deepEqual(plain(ranked.q.map(p=>p.rank)),[1,1]);
  assert.equal(ranked.nq.length,1);
  assert.equal(players[2].rank,undefined,'input is not mutated');
});

test('season API failure is an error, never a browser reconstruction', async () => {
  let calls=0, now=1000, available=false;
  const urls=[], POOL={cur:'ladder'};
  const c=await modules(['10-data-04.js','34-seasons-00.js','34-seasons-00-api.js'], {
    SEASON:{TZ_OFFSET_HOURS:0}, Date:class extends Date {static now(){return now;}}, POOL,
    getJSON:async(url)=>{ calls++; urls.push(url); if(!available) throw Error('offline'); return {json:async()=>({players:[{tag:'A#1',pts:1500.123}],matches:1,computedAt:42,policy:{start:1000,minGames:3,tzOffsetHours:0}})}; },
    loadMatches:()=>{throw Error('must not reconstruct');}
  });
  await assert.rejects(c.get('seasonStandings')(0),/offline/);
  available=true;
  assert.equal((await c.get('seasonStandings')(0)).players[0].pts,1500.123);
  assert.equal((await c.get('seasonStandings')(0)).start,1000);
  await c.get('seasonStandings')(0); assert.equal(calls,2);
  now+=60001; await c.get('seasonStandings')(0); assert.equal(calls,3);
  // Each rating has its own season table and its own cache entry.
  assert.match(urls[2],/season=0&pool=ladder$/);
  POOL.cur='w3c'; await c.get('seasonStandings')(0); assert.equal(calls,4);
  assert.match(urls[3],/&pool=w3c$/);
});

test('rating labels keep thousandth precision', async () => {
  const c=await client();
  assert.equal(c.get('fmtDelta')(-0.001),'−0.001');
  assert.match(c.get('deltaBadge')([1500,-8.123]),/−8\.123/);
});

test('visible rating change is rounded to whole points, tooltip keeps the exact value', async () => {
  const c=await client();
  const badge=c.get('deltaBadge')([1500,21.201]);
  assert.match(badge,/>\+21<\/span>$/);
  assert.match(badge,/title="[^"]*\+21\.201/);
  assert.equal(c.get('fmtDeltaWhole')(-7.6),'−8');
  assert.equal(c.get('fmtDeltaWhole')(0.5),'+1');
  assert.equal(c.get('fmtDeltaWhole')(-0.5),'−1');
  assert.equal(c.get('fmtDeltaWhole')(-1.5),'−2');
  assert.equal(c.get('fmtDeltaWhole')(0.2),'+0');
  assert.equal(c.get('fmtDeltaWhole')(0),'±0');
});

test('failed daily revalidation does not certify old days under the new revision', async () => {
  const initial = {revision:'old',days:[{date:'2026-10-01'}]};
  const stored = new Map([['idx',initial],['day:2026-10-01',{data:{matches:[{id:'m'}]},etag:'old'}]]);
  const c=await modules(['10-data-03.js'],{normFull:m=>({...m,t:1}),
    idb:{get:async key=>stored.get(key),set:async(key,value)=>stored.set(key,value)},
    getJSON:async url=>{if(url.endsWith('index.json')) return {json:async()=>({revision:'new',days:[{date:'2026-10-01',url:'/day'}]})}; throw Error('offline');}});
  const records=await c.get('loadMatches')(true);
  assert.equal(records.length,1);
  assert.equal(stored.get('idx').revision,'old');
  assert.equal(c.get('MS.stale'),true);
});
// Four stored days checked at revision r1; the index now says r2 and counts another game in the oldest day.
// A second tab is another client over the same storage and the same server.
async function storedDays(globals = {}, tab) {
  const dates = ['2026-10-05','2026-10-04','2026-10-03','2026-10-02'], asked = [], read = [];
  const clock = tab?.clock || {now:1000000}, now = clock.now;
  const stored = tab?.stored || new Map([['idx',{revision:'r1',checkedAt:now,days:dates.map(date=>({date,rev:'r1',at:now,matches:1,etag:'e-'+date}))}],
    ...dates.map(date=>['day:'+date,{etag:'e-'+date,data:{matches:[{id:date}]}}])]);
  // The server: its revision, the days that got another game (the index counts it at once) and the days whose
  // document is an older one the server still keeps, without that game.
  const state = tab?.state || {revision:'r2',grown:{'2026-10-02':true},kept:{}};
  const c = await modules(['10-data-03.js'],{normFull:m=>({...m,t:1}),Date:class extends Date {static now(){return clock.now;}},
    idb:{get:async key=>(read.push(key),stored.get(key)),set:async(key,value)=>stored.set(key,value)},
    getJSON:async(url,options)=>{
      if(url.endsWith('index.json')) return {json:async()=>({revision:state.revision,days:dates.map(date=>({date,matches:state.grown[date]?2:1,url:'/'+date}))})};
      const date=url.slice(1,11), grown=state.grown[date]&&!state.kept[date], etag=(grown?'grown-':'e-')+date;
      // Every day is asked for as the site's view; the tests name the requests without that part.
      if(!url.includes('?view=site')) throw Error('the whole document was asked for');
      asked.push(url.slice(1).replace('?view=site','').replace('&revision=','?revision='));
      if(state.broken?.[date]) throw Error('offline');
      return options.headers['If-None-Match']===etag ? {status:304} : {status:200,headers:{get:()=>etag},
        json:async()=>({matches:[{id:date},...(grown?[{id:'new-'+date}]:[])]})};
    },...globals});
  return {c,stored,asked,read,dates,state,clock,advance:ms=>{clock.now+=ms;}};
}
const dayRevisions = stored => Object.fromEntries(stored.get('idx').days.map(d=>[d.date,d.rev]));

test('a new revision asks again for the two newest days and a day whose game count changed', async () => {
  const {c,stored,asked,read,advance}=await storedDays();
  advance(60000);
  assert.equal((await c.get('loadMatches')(true)).length,5);
  assert.deepEqual(asked.sort(),['2026-10-02','2026-10-04','2026-10-05']);
  // The day left alone is not vouched for at the new revision: it is asked for again in its turn.
  assert.deepEqual(dayRevisions(stored),{'2026-10-05':'r2','2026-10-04':'r2','2026-10-03':'r1','2026-10-02':'r2'});
  assert.equal(stored.get('idx').days[3].matches,2);
  assert.equal(c.get('MS.deferred'),true);
  asked.length=0; read.length=0; advance(31*60000);
  assert.equal((await c.get('refreshMatches')()).length,5);
  assert.deepEqual(asked,['2026-10-03']);
  assert.equal(dayRevisions(stored)['2026-10-03'],'r2');
  assert.equal(c.get('MS.deferred'),false);
  assert.deepEqual(read,['idx'],'days held in memory are not read from storage again');
});

test("a day another tab stored and vouched for is taken from storage, not from this tab's memory", async () => {
  const first=await storedDays();
  first.state.revision='r1'; first.state.grown={};
  assert.equal((await first.c.get('loadMatches')(true)).length,4);
  // A game is added to the newest day; the other tab fetches it and records the day at the new revision.
  first.state.revision='r2'; first.state.grown['2026-10-05']=true;
  const second=await storedDays({},first);
  assert.equal((await second.c.get('loadMatches')(true)).length,5);
  first.asked.length=0; first.advance(61000);
  const list=await first.c.get('refreshMatches')();
  assert.deepEqual(first.asked,[],'the stored index vouches for every day at this revision');
  assert.ok(list.some(m=>m.id==='new-2026-10-05'),'the newer stored day replaces the games held in memory');
});

test('a document behind the index keeps its day due until the day arrives as the index counts it', async () => {
  // The server keeps an older day's document for ten minutes: the index already counts the new game, the document does not have it.
  const {c,stored,asked,state,advance}=await storedDays();
  state.kept={'2026-10-02':true};
  assert.equal((await c.get('loadMatches')(true)).length,4);
  assert.equal(stored.get('idx').days[3].matches,1,'the count kept is the one of the document, not of the index');
  asked.length=0; advance(61000);
  await c.get('refreshMatches')();
  assert.deepEqual(asked,['2026-10-02'],'asked for again though the revision did not move');
  state.kept={}; asked.length=0; advance(61000);
  assert.equal((await c.get('refreshMatches')()).length,5);
  assert.deepEqual(asked,['2026-10-02']);
  asked.length=0; advance(61000);
  await c.get('refreshMatches')();
  assert.deepEqual(asked,[]);
});

test('an unchanged revision asks for no day, and a stored index of the earlier form vouches for its days', async () => {
  const {c,stored,asked,read,state,advance}=await storedDays();
  stored.set('idx',{revision:'r1',checkedAt:1000000,days:stored.get('idx').days.map(d=>({date:d.date}))});
  state.revision='r1';
  assert.equal((await c.get('loadMatches')(true)).length,4);
  assert.deepEqual(asked,[]);
  assert.ok(stored.get('idx').days.every(d=>d.etag==='e-'+d.date),'each day is now recorded with its document');
  read.length=0; advance(61000);
  await c.get('refreshMatches')();
  assert.deepEqual(read,['idx'],'so the days in memory are not read from storage again');
  // The next revision finds no count stored for those days, so every one of them is asked for.
  state.revision='r2';
  await c.get('refreshMatches')();
  assert.equal(asked.length,4);
});

test('a browser whose storage keeps nothing does not download every day again on each refresh', async () => {
  const {c,asked,stored,state,advance}=await storedDays();
  stored.clear(); stored.set=()=>stored;
  state.revision='r1'; state.grown={};
  assert.equal((await c.get('loadMatches')(true)).length,4);
  assert.equal(asked.length,4);
  asked.length=0; advance(61000);
  assert.equal((await c.get('refreshMatches')()).length,4);
  assert.deepEqual(asked,[],'the days in memory serve while the revision stands');
  state.revision='r2'; advance(61000);
  await c.get('refreshMatches')();
  assert.deepEqual(asked.sort(),['2026-10-04','2026-10-05'],'and only the newest days are asked for when it moves');
});

test("a moderator's page asks for the older days every five minutes, and for every day at once after its own correction", async () => {
  const {c,stored,asked,state,advance}=await storedDays({isStaff:()=>true});
  await c.get('loadMatches')(true);
  assert.deepEqual(asked.sort(),['2026-10-02','2026-10-04','2026-10-05'],'as for any visitor: the newest two and the day whose count changed');
  asked.length=0; advance(5*60000);
  await c.get('refreshMatches')();
  assert.deepEqual(asked,['2026-10-03'],'an older day waits five minutes, not half an hour');
  // The page corrects a game: its next reading asks for every day, naming the revision.
  c.run('MS.exact = true');
  state.revision='r3'; asked.length=0; advance(1000);
  await c.get('loadMatches')(true);
  assert.equal(asked.length,4);
  assert.ok(asked.every(url=>url.endsWith('?revision=r3')),'so the server answers with the days as they are now');
  assert.ok(Object.values(dayRevisions(stored)).every(rev=>rev==='r3'));
  assert.equal(c.get('MS.exact'),false);
  state.revision='r4'; asked.length=0; advance(61000);
  await c.get('refreshMatches')();
  assert.deepEqual(asked.sort(),['2026-10-04','2026-10-05'],'and the readings after it are ordinary again');
});
test('a day that failed is asked for alone on the next try, the settled days are not asked for again', async () => {
  const {c,stored,asked,state}=await storedDays();
  c.run('MS.exact = true');
  state.broken={'2026-10-03':true};
  assert.equal((await c.get('loadMatches')(true)).length,5,'the stored copy of the failed day is still shown');
  assert.equal(asked.length,4);
  assert.equal(c.get('MS.stale'),true);
  assert.equal(stored.get('idx').revision,'r1','the index is not vouched for while a day is unsettled');
  assert.deepEqual(dayRevisions(stored),{'2026-10-05':'r2','2026-10-04':'r2','2026-10-03':'r1','2026-10-02':'r2'});
  state.broken={}; asked.length=0;
  await c.get('loadMatches')(true);
  assert.deepEqual(asked,['2026-10-03?revision=r2']);
  assert.equal(stored.get('idx').revision,'r2');
  assert.equal(c.get('MS.stale'),false);
});
test('unavailable uncached daily data produces an error instead of an empty history',async()=>{
  const c=await modules(['10-data-03.js'],{normFull:m=>m,idb:{get:async()=>undefined,set:async()=>{}},
    getJSON:async url=>{if(url.endsWith('index.json'))return {json:async()=>({revision:'r',days:[{date:'2026-10-01',url:'/day'}]})};throw Error('offline');}});
  await assert.rejects(c.get('loadMatches')(true),/match_data_unavailable/);
});

test('the home page takes its numbers from the server\'s count and never reads the match history', async () => {
  const asked = [], facts = { innerHTML: '' };
  const fetcher = async url => { asked.push(String(url)); return String(url).includes('/v1/home-facts')
    ? { ok: true, status: 200, json: async () => ({ visitors: { patch: '1.59c', players: 3330, games: 11610, average_ms: 3010453.8 }, staff: { patch: '1.59c', players: 3377, games: 12111, average_ms: null } }) }
    : { ok: true, status: 200, headers: new Headers(), json: async () => ({ players: [], pagination: { total_pages: 1 } }) }; };
  const c = await client({ fetcher });
  // Only the blocks the page really has.
  c.context.document.querySelector = selector => selector === '#facts' ? facts : null;
  c.run('chatStart=()=>{}; newsHome=()=>{}; streamsPanel=async()=>{}; communityTreeBannerLoad=()=>{}; window.histories=0; loadMatches=async()=>{window.histories++;return []};');
  await c.get('pages.home')();
  for (let i = 0; i < 20; i++) await new Promise(setImmediate);
  const shown = () => [...facts.innerHTML.matchAll(/<b [^>]*>(.*?)<\/b>/g)].map(m => m[1].replace(/\D(?=\d{3}$)/, ''));
  assert.deepEqual(shown(), ['1.59c', '3330', '11610', '50']);
  const readings = asked.filter(url => url.includes('/v1/home-facts')).length;
  assert.equal(readings, 1);
  // The page drawn again for a moderator, once the sign-in is known: the numbers held, those of a reader of every game.
  c.run('AUTH.user={role:"moderator",battletag:"M#1"}');
  await c.get('pages.home')();
  for (let i = 0; i < 20; i++) await new Promise(setImmediate);
  assert.deepEqual(shown(), ['1.59c', '3377', '12111', '—']);
  assert.equal(asked.filter(url => url.includes('/v1/home-facts')).length, readings);
  await c.get('pages.home')(true);
  for (let i = 0; i < 20; i++) await new Promise(setImmediate);
  assert.equal(c.context.window.histories, 0);
  // The start of the page and its two-minute timer (not run here): the history is asked for on the matches page alone.
  const boot = await fs.readFile(new URL('../web/modules/99-boot-00.js', import.meta.url), 'utf8');
  assert.equal(boot.split('loadMatches(').length, 2);
  assert.match(boot, /if \(route\.current === "matches"\) \{\s*MS\.loading && !MS\.done \|\| \(MS\.loading = null, loadMatches\(\)/);
});

test('callers asking for the ladder at once share one request for its pages', async () => {
  const asked = [];
  const c = await modules(['10-data-04.js'], {sessionStorage:{getItem:()=>null,setItem(){}},
    getJSON:async url=>{asked.push(url);await null;return {json:async()=>({players:[{rank:1,battletag:'P#'+url.slice(-1)}],pagination:{total_pages:3}})};}});
  const load = c.get('loadLadder'), [a, b, d] = await Promise.all([load(), load(), load()]);
  assert.equal(asked.length, 3, 'three pages once, not once per caller');
  assert.equal(a.length, 3);
  assert.ok(a === b && b === d);
  await load();
  assert.equal(asked.length, 3, 'the loaded ladder is kept for a minute');
});

test('a ladder held under ten minutes is given at once while a newer one is read behind it', async () => {
  let now = 1000, reads = 0, offline = false;
  const asked = [], MS = {exact:false};
  const c = await modules(['10-data-04.js'], {sessionStorage:{getItem:()=>null,setItem(){}}, MS,
    Date:class extends Date {static now(){return now;}},
    getJSON:async url=>{asked.push(url);await null;if(offline)throw Error('offline');
      return {json:async()=>({players:[{rank:1,battletag:'P#'+url.slice(-1),mmr:1500+reads}],pagination:{total_pages:3}})};}});
  const load = c.get('loadLadder'), first = await load();
  assert.equal(asked.length, 3);
  now += 61000; reads = 1;
  const arrived = [], given = await load(rows => arrived.push(rows));
  assert.ok(given === first, 'the visitor is shown the copy held, without waiting');
  assert.equal(asked.length, 4, 'and a newer one is on its way: its first page is asked for');
  await new Promise(resolve => setTimeout(resolve, 5));
  assert.equal(asked.length, 6);
  assert.equal(arrived.length, 1, 'the page showing the ladder is told when it arrives');
  assert.equal(arrived[0][0].mmr, 1501);
  assert.ok(await load() === arrived[0]);
  assert.equal(asked.length, 6, 'the newer copy is fresh for a minute');
  // A reading behind the page that fails leaves the copy held, and nothing is reported as arrived.
  now += 61000; offline = true;
  assert.ok(await load(rows => arrived.push(rows)) === arrived[0]);
  await new Promise(resolve => setTimeout(resolve, 5));
  assert.equal(arrived.length, 1);
  // Right after the page's own correction the newer ladder is waited for.
  offline = false; reads = 2; MS.exact = true;
  assert.equal((await load())[0].mmr, 1502);
  MS.exact = false;
  now += 61000;
  await load(rows => arrived.push(rows));
  await new Promise(resolve => setTimeout(resolve, 5));
  assert.equal(arrived.length, 1, 'a newer ladder that says the same is not drawn again');
  // A copy of ten minutes or more is not shown: the caller waits for the new one, as before.
  now += 10 * 60000; reads = 3;
  assert.equal((await load())[0].mmr, 1503);
});

test('a ladder kept by the tab from before a reload is shown only while under ten minutes old', async () => {
  const kept = at => JSON.stringify({at, rows:[{tag:'Old#1'}]});
  const open = async at => { const asked = [];
    const c = await modules(['10-data-04.js'], {sessionStorage:{getItem:()=>kept(at),setItem(){}},
      Date:class extends Date {static now(){return 20 * 60000;}},
      getJSON:async url=>{asked.push(url);await null;return {json:async()=>({players:[{rank:1,battletag:'New#1'}],pagination:{total_pages:1}})};}});
    return {rows:await c.get('loadLadder')(), asked}; };
  const recent = await open(15 * 60000), old = await open(5 * 60000);
  assert.equal(recent.rows[0].tag, 'Old#1');
  assert.equal(recent.asked.length, 1, 'with a newer one read behind it');
  assert.equal(old.rows[0].tag, 'New#1');
});

test("a season's table held is given at once, read once behind the page, and the view told of the newer one", async () => {
  let now = 1000, calls = 0;
  const c = await modules(['10-data-04.js','34-seasons-00.js','34-seasons-00-api.js'], {
    SEASON:{TZ_OFFSET_HOURS:0}, Date:class extends Date {static now(){return now;}}, POOL:{cur:'ladder'},
    getJSON:async()=>{ const pts = 1500 + ++calls; await null;
      return {json:async()=>({players:[{tag:'A#1',pts}],matches:1,computedAt:42,policy:{start:1000,minGames:3,tzOffsetHours:0}})}; }});
  const standings = c.get('seasonStandings'), [a, b] = await Promise.all([standings(0), standings(0)]);
  assert.equal(calls, 1, 'two callers at once share one reading');
  assert.ok(a === b);
  now += 61000;
  const arrived = [], given = await standings(0, 'ladder', table => arrived.push(table));
  assert.equal(given.players[0].pts, 1501, 'the table held');
  await standings(0);
  assert.equal(calls, 2, 'one reading behind the page');
  await new Promise(resolve => setTimeout(resolve, 5));
  assert.equal(arrived.length, 1);
  assert.equal(arrived[0].players[0].pts, 1502);
  assert.equal((await standings(0)).players[0].pts, 1502);
  now += 61000; calls--;
  await standings(0, 'ladder', table => arrived.push(table));
  await new Promise(resolve => setTimeout(resolve, 5));
  assert.equal(arrived.length, 1, 'a newer table that says the same is not drawn again');
});

test('a visitor the page says is not signed in is not asked about again', async () => {
  let asked = 0;
  const run = async dataset => { const AUTHED = {battletag:'A#1'};
    const c = await modules(['20-ui-05.js'], {document:{documentElement:{dataset}},
      fetch:async()=>{asked++;return {status:200,json:async()=>AUTHED};}});
    await c.get('checkAuth')();
    return c.get('AUTH'); };
  const guest = await run({signedOut:''});
  assert.equal(asked, 0);
  assert.equal(guest.user, null);
  assert.ok(guest.available && guest.checked);
  const member = await run({designScope:'abc'});
  assert.equal(asked, 1, 'anyone else is looked up as before');
  assert.equal(member.user.battletag, 'A#1');
});

test('the account the page names is there at once, and is taken from it one time', async () => {
  const dataset = {account:JSON.stringify({battletag:'A#1', role:'admin'})};
  const c = await modules(['20-ui-05.js'], {document:{documentElement:{dataset}}, fetch:async()=>assert.fail('nobody is asked')});
  const AUTH = c.get('AUTH');
  // Without waiting: the header and the page are drawn in the same run of the code.
  const checked = c.get('checkAuth')();
  assert.deepEqual([AUTH.user.role, AUTH.checked, AUTH.available, c.get('me')()], ['admin', true, true, 'A#1']);
  assert.ok(!('account' in dataset), 'it may be out of date later');
  await checked;
  assert.equal(AUTH.user.battletag, 'A#1');
});

test('favourite races are counted once for a list of games, and again for another list', async () => {
  const c = await modules(['20-ui-11.js'], {});
  const game = (tag, race, place) => ({hasStats:true, players:[{tag, race, place}]});
  const games = [game('A#1','hum',1), game('A#1','hum',2), game('a#1','orc',1), {hasStats:false, players:[{tag:'A#1', race:'elf', place:1}]}];
  c.get('favRaces')(games);
  const counted = c.get('FAV');
  assert.deepEqual(JSON.parse(JSON.stringify(counted.get('a#1'))), {hum:{n:2,w:1}, orc:{n:1,w:1}});
  c.get('favRaces')(games);
  assert.ok(c.get('FAV') === counted, 'the same list is not counted again');
  c.get('favRaces')([...games, game('B#2','hum',1)]);
  assert.ok(c.get('FAV') !== counted, 'another list is');
  assert.equal(c.get('FAV').get('b#2').hum.n, 1);
});

test('the chat goes to its end at once when it is first filled, and by the smooth scroll of its style after that', async () => {
  const frames = [], list = {innerHTML:'', scrollHeight:900, scrollTop:0, clientHeight:200, jumps:[],
    scrollTo(to) { this.jumps.push(to); this.scrollTop = to.top; }, querySelectorAll: () => []};
  const c = await modules(['21-chat-00.js'], {requestAnimationFrame: fn => frames.push(fn),
    $: selector => selector === '#chlist' ? list : null, t: key => key});
  c.run('chatMsg = m => "<p>" + m.id + "</p>"; chatOnlineDraw = () => {};');
  const frame = () => frames.splice(0).forEach(fn => fn());
  c.run('CH.msgs = []');
  c.get('chatRender')(true); frame();
  assert.deepEqual(JSON.parse(JSON.stringify(list.jumps)), [{top:900, behavior:'instant'}], 'an empty list has nowhere to run');
  list.jumps.length = 0;
  c.run('CH.msgs = [{id:1}]');
  c.get('chatRender')(true); frame();
  assert.deepEqual(JSON.parse(JSON.stringify(list.jumps)), [{top:900, behavior:'instant'}], 'the first messages: at once');
  list.jumps.length = 0; list.scrollHeight = 1000; list.scrollTop = 780;
  c.run('CH.msgs = [{id:1},{id:2}]');
  c.get('chatRender')(false); frame();
  assert.deepEqual(JSON.parse(JSON.stringify(list.jumps)), [], 'a message arriving while the visitor is at the end is followed smoothly');
  assert.equal(list.scrollTop, 1000);
  list.scrollTop = 100; list.scrollHeight = 1100;
  c.run('CH.msgs = [{id:1},{id:2},{id:3}]');
  c.get('chatRender')(false); frame();
  assert.equal(list.scrollTop, 100, 'and a visitor reading earlier messages is left there');
});

test('the chat list is written again only when its markup changed', async () => {
  const c = await modules(['21-chat-00.js'], {}), draw = c.get('chatDraw'), el = {innerHTML:''};
  assert.equal(draw(el,'<p>a</p>'), true);
  el.innerHTML = 'kept as the page has it';
  assert.equal(draw(el,'<p>a</p>'), false);
  assert.equal(el.innerHTML, 'kept as the page has it');
  assert.equal(draw(el,'<p>b</p>'), true);
  assert.equal(el.innerHTML, '<p>b</p>');
});

test("the site's view of a day gives the client the same game as the whole document", async () => {
  const c = await client(), race = Object.keys(c.get('G').races)[0];
  const whole = { schema_version: 1, date: '2026-11-18', timezone: 'UTC', total_matches: 2, matches: [{
    id: 'm1', game_id: 'm1', match_id: 'm1', game_name: 'SurvChaos #7', game_number: 7, map_name: 'Survival Chaos Reborn', map_version: '1.59b',
    started_at: '2026-11-18T03:34:32.903Z', time_source: 'bot', status: 'validated', created_at: '2026-11-18T03:34:16.000Z',
    finalized_at: '2026-11-18T04:25:30.000Z', source: 'bot', replay_url: 'https://w3battle.net/replays/m1.w3g', recovery_method: null, date_source: 'bot',
    players: [0, 1, 2, 3].map((slot) => ({ slot, battletag: 'P#' + slot, game_name: 'P' + slot, battle_net_region: slot ? 'eu' : null, result: slot ? 'LOSS' : 'WIN' })),
    statistics: { status: 'reported', source: 'dns_r8', reporters: [0], winner_slot: 0, duration_ms: 2976000,
      players: [0, 1, 2, 3].map((slot) => ({ slot, race, bonus: ['halt', 'ngwr'], aura: 'A04A', ultimate: 'A0QW', place: slot + 1,
        time_alive_ms: 2976000 - slot * 1000, rerolls: slot, initial_race: slot ? race : null, reroll_races: slot ? [race] : [], aspect: 'x', aspect_random: !slot })) },
    timeline: { status: 'complete', complete: true, events: [{ seq: 1, slot: 0, type: 'UNIT_BUY', id: 'hfoo', time: 12340 }, { seq: 2, slot: 1, type: 'PICK_AURA', id: 'A04A', time: 20 }] },
    survivalchaos: { id: 'm1', players: [] }, closure: null, drawn: false, mmd: { format: 'w3mmd', version: 1, reports: [{ sender_slot: 0, outcome: 'WIN', messages: ['FlagP 0 winner'] }] },
    receipts: [{ slot: 0, event: 's', received_at: '2026-11-18T03:35:00.000Z' }], departures: [] },
  { id: 'w3c-1', game_id: null, match_id: 'w3c-1', game_name: 'W3Champion game #3', game_number: 3, map_name: 'Survival Chaos Reborn', map_version: '1.59b',
    started_at: '2026-11-18T00:24:22.256Z', time_source: 'w3c', status: 'validated', created_at: '2026-11-18T01:00:32.000Z', finalized_at: '2026-11-18T01:00:32.000Z',
    source: 'w3c', replay_url: null, recovery_method: null, date_source: 'w3c',
    players: [0, 1, 2, 3].map((slot) => ({ slot, battletag: 'W#' + slot, game_name: 'W' + slot, battle_net_region: null, result: slot === 3 ? 'WIN' : 'LOSS', w3c_mmr_before: 1500 + slot, w3c_mmr_after: 1490 + slot })),
    statistics: { status: 'missing' }, timeline: { status: 'missing', complete: false }, survivalchaos: null, closure: null, drawn: false,
    mmd: { format: 'w3mmd', version: 1, reports: [] }, receipts: [], departures: [] }] };
  const view = JSON.parse(siteView(JSON.stringify(whole)));
  assert.equal(view.total_matches, 2);
  assert.ok(!('mmd' in view.matches[0]) && !('receipts' in view.matches[0]) && !('survivalchaos' in view.matches[0]));
  const normFull = c.get('normFull');
  whole.matches.forEach((m, i) => assert.deepEqual(plain(normFull(view.matches[i])), plain(normFull(m))));
  assert.equal(plain(normFull(view.matches[0])).tl.e.length, 2);
  assert.deepEqual(plain(normFull(view.matches[1])).players[0].w3c, [1503, -10]);
});

test('date formatters are made once for a language, a zone and a set of fields', async () => {
  const c = await client();
  const when = c.get('fmtWhen'), at = Date.UTC(2026, 11, 17, 18, 5);
  when(at, {}, 'Asia/Seoul');
  const made = c.get('TIME_FORMATS').size;
  for (let i = 0; i < 60; i++) when(at + i * 60000, {}, 'Asia/Seoul');
  assert.equal(c.get('TIME_FORMATS').size, made);
  c.run('lang = "de"');
  assert.equal(when(at, {}, 'Europe/Moscow'), '17. Dez., 18:05 UTC (21:05)');
});

test("a season's tables that fail say so once, and nothing goes on waiting under the error", async () => {
  const c = await client({ fetcher: async () => ({ ok: false, status: 503, json: async () => ({ error: 'unavailable' }) }) });
  const gone = [], body = { innerHTML: '' }, waiting = ['w3c', 'ladder'].map(pool => ({ remove() { gone.push(pool); } }));
  const both = { removeAttribute: name => gone.push(name) };
  const box = { innerHTML: '', isConnected: true, querySelector: selector => ({ '#sbody': body, '.scols': both })[selector] ?? null, querySelectorAll: selector => selector.split(',').includes('.loading') ? waiting : [] };
  const drawing = c.get('seasonView')(box);
  assert.equal(box.innerHTML.match(/class="loading"/g).length, 2, 'a box for each ladder while the tables are read');
  await drawing;
  assert.match(body.innerHTML, /class="empty err"/);
  assert.deepEqual(gone, ['w3c', 'ladder', 'data-waits']);
});
