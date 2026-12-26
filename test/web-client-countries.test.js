import test from 'node:test';
import assert from 'node:assert/strict';
import {createCountryHydrator, playerLabelHtml, countryFlag} from '../web/player-countries.js';
import {gameFromSearch, scopedUrl, LIVE} from '../web/game-context.js';
function label(tag) {
  const slot={innerHTML:''};
  return {dataset:{playerTag:tag},isConnected:true,querySelector:()=>slot,slot};
}
test('country labels escape names and never invent an unknown flag', () => {
  assert.match(playerLabelHtml('<img onerror="x">#1','PL'),/&lt;img/);
  assert.doesNotMatch(playerLabelHtml('<img onerror="x">#1','PL'),/<img onerror/);
  assert.equal(countryFlag(null),'');
  assert.equal(countryFlag('\" onerror=x'),'');
  assert.doesNotMatch(playerLabelHtml('P#1',null),/flags-v1/);
});
test('country hydration batches at most 50 full tags, deduplicates and caches', async () => {
  const nodes=Array.from({length:102},(_,i)=>label('Player#'+i));
  nodes.push(label('PLAYER#1'));
  const requests=[];
  const h=createCountryHydrator({now:()=>1000,fetcher:async input=>{
    const tags=new URL(input,'https://w3battle.net').searchParams.getAll('tag');
    requests.push(tags);
    return {ok:true,json:async()=>({players:tags.filter(tag=>!tag.endsWith('#101')).map(battletag=>({battletag,country_code:'PL'}))})};
  }});
  await h.hydrate({querySelectorAll:()=>nodes});
  assert.deepEqual(requests.map(r=>r.length),[50,50,2]);
  assert.equal(requests.flat().length,102);
  assert.match(nodes[0].slot.innerHTML,/flags-v1\/pl.svg/);
  assert.match(nodes[102].slot.innerHTML,/flags-v1\/pl.svg/);
  assert.equal(nodes[101].slot.innerHTML,'');
  await h.hydrate({querySelectorAll:()=>[label('Player#0')]});
  assert.equal(requests.length,3);
});
test('countries asked for before the names are drawn are there when it is done, another request on its way or not', async () => {
  const requests=[];
  const h=createCountryHydrator({now:()=>1000,fetcher:async input=>{
    const tags=new URL(input,'https://w3battle.net').searchParams.getAll('tag');
    requests.push(tags);
    return {ok:true,json:async()=>({players:tags.map(battletag=>({battletag,country_code:'PL'}))})};
  }});
  const first=h.ask(['One#1','ONE#1','no tag',undefined]);
  await null;await null;
  await h.ask(['Two#2']);
  assert.deepEqual(['One#1','two#2'].map(tag=>h.lookup(tag)?.code),['PL','PL']);
  await first;await h.ask(['One#1','Two#2']);
  assert.deepEqual(requests,[['One#1'],['Two#2']]);
});
test('a player asked for again while the answer is on its way is asked for once, and a name drawn meanwhile gets its flag', async () => {
  const requests=[];
  const h=createCountryHydrator({now:()=>1000,fetcher:async input=>{
    const tags=new URL(input,'https://w').searchParams.getAll('tag');requests.push(tags);await new Promise(resolve=>setTimeout(resolve,5));
    return {ok:true,json:async()=>({players:tags.map(tag=>({battletag:tag,country_code:'PL'}))})};
  }});
  const first=h.ask(['One#1']);
  await null;await null;
  const drawn=label('One#1'),again=h.ask(['One#1']),painted=h.hydrate({querySelectorAll:()=>[drawn]});
  await Promise.all([first,again,painted]);await h.ask([]);
  assert.deepEqual(requests,[['One#1']]);
  assert.match(drawn.slot.innerHTML,/pl.svg/);
});
test('failed country lookup preserves existing flag and permits a later retry', async () => {
  let now=1000, count=0;
  const p=label('Known#1'); p.slot.innerHTML=countryFlag('FR');
  const h=createCountryHydrator({now:()=>now,fetcher:async()=>{count++;throw Error('offline');}});
  await h.hydrate({querySelectorAll:()=>[p]});
  assert.match(p.slot.innerHTML,/fr.svg/);
  now+=30001;
  await h.hydrate({querySelectorAll:()=>[p]});
  assert.equal(count,2);
});
test('game scope applies only to community routes and defaults to the active game', () => {
  assert.equal(LIVE,true);
  assert.equal(gameFromSearch('?game=invalid'),'survival-chaos');
  const origin='https://w3battle.net';
  for(const url of ['/v1/leaderboard?page=2','/exports/daily/index.json','/auth/me','/community/players?tag=P%231'])
    assert.equal(scopedUrl(url,'survival-chaos',origin),origin+url);
  for(const url of ['/forum/index?lang=en','/tournaments/get?id=1','/admin/users','/season/prizes','/streams/list','/chat/send'])
    assert.equal(new URL(scopedUrl(url,'survival-chaos',origin)).searchParams.get('game'),'survival-chaos');
  assert.equal(scopedUrl('https://example.com/forum/index','survival-chaos',origin),'https://example.com/forum/index');
});

test('canonical export URLs use the current Worker in local and alias previews', () => {
  assert.equal(scopedUrl('https://w3battle.net/exports/daily/2026-10-01.json','survival-chaos','http://localhost:8787'),'http://localhost:8787/exports/daily/2026-10-01.json');
  assert.equal(scopedUrl('https://example.com/exports/daily/data.json','survival-chaos','http://localhost:8787'),'https://example.com/exports/daily/data.json');
});
