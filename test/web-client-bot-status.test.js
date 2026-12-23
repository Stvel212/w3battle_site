import test from 'node:test';
import assert from 'node:assert/strict';
import { client } from './web-client-helpers.js';

const iso = (offset = 0) => new Date(Date.now() + offset).toISOString();
const room = '[MMR>1000]SurvChaos #101';
const bot1 = () => ({
  id: 'bot1', nickname: 'Coral', region: 'EU', mmr: 1000, state: 'lobby',
  seen_at: iso(), listed: true, lobby_name: room, players: 0, map_title: 'Survival Chaos Reborn 1.59c Ranked',
});
const snapshot = (rows, overrides = {}) => ({ updated_at: iso(), directory: 'ok', bots: rows, ...overrides });

async function panel(responseDate) {
  const copied = [], requests = [];
  let answer;
  const c = await client({
    AbortController, navigator: { clipboard: { writeText: async value => copied.push(value) } },
    fetcher: async url => {
      requests.push(String(url));
      return { ok: !!answer, status: answer ? 200 : 503, json: async () => answer,
        headers: {get: name => name === 'Date' ? responseDate : null} };
    },
  });
  const signals = [{}, {}], label = { textContent: '' };
  const cards = { writes: 0, html: '', contains: () => false,
    querySelectorAll: selector => selector === '.host-seen' ? signals : [],
    get innerHTML() { return this.html; }, set innerHTML(value) { this.html = value; this.writes++; } };
  const nodes = { '.host-cards': cards, '.host-check span': label, '[data-host-refresh]': { setAttribute() {} } };
  c.context.testPanel = { querySelector: s => nodes[s] };
  c.run("lang='ru'; HOST_PANEL.root=testPanel");
  return {
    c, copied, requests, cards, label, signals,
    async refresh(value) {
      answer = value;
      c.run('HOST_PANEL.visible=true');
      await c.run('refreshHostPanel()');
      return cards.innerHTML;
    },
    // A queued click can arrive after the directory changed or the panel closed.
    async copy(name) {
      c.context.testButton = { dataset: { hostCopy: name }, isConnected: true };
      c.run('HOST_PANEL.visible=false');
      await c.run('hostCopy(testButton)');
    },
  };
}

test('online statistics links to the host panel, which loads both hosts on demand and preserves zero', async () => {
  const p = await panel();
  assert.match(p.c.run('gameActivityPanelContent()'), /activity-hosts-link[^>]*>Хост-боты/);
  assert.match(p.c.run('hostPanelMarkup()'), /aria-controls="host-list"/);
  await p.c.run('refreshHostPanel()');
  assert.equal(p.requests.length, 0);
  const html = await p.refresh(snapshot([
    { ...bot1(), id: 'bot2', nickname: 'Emerald', mmr: 1550, players: 4, lobby_name: '[MMR>1550]SurvChaos #102' },
    bot1(),
  ]));
  assert.equal(p.requests.length, 1);
  assert.match(p.requests[0], /\/v1\/bots$/);
  assert.match(html, /BOT1.*1000\+ MMR.*<h3>Coral<\/h3>[\s\S]*BOT2.*1550\+ MMR.*<h3>Emerald<\/h3>/);
  for (const value of ['0 / 4', '4 / 4', 'v1.59c', 'Лобби открыто', 'Лобби заполнено', 'data-host-copy="[MMR&gt;1000]SurvChaos #101"'])
    assert.ok(html.includes(value), value);
  await p.copy(room);
  assert.deepEqual(p.copied, [room]);
  assert.match(p.label.textContent, /скопировано/);
});

test('a stale or absent agent cannot claim current status but an independent public room remains visible', async () => {
  const p = await panel();
  const old = { ...bot1(), seen_at: iso(-125000) };
  const visible = await p.refresh(snapshot([old]));
  assert.match(visible, /Лобби открыто/);
  assert.match(visible, /data-host-copy=/);
  assert.doesNotMatch(visible, /host-seen is-fresh|v1\.59c/);
  await p.copy(room);
  assert.deepEqual(p.copied, [room]);
  const absent = await p.refresh(snapshot([{ ...old, listed: false, lobby_name: null }]));
  assert.match(absent, /Нет связи/);
  assert.match(absent, /Нет данных/);
  assert.doesNotMatch(absent, /data-host-copy=|0 \/ 4|Лобби открыто/);
  const local = await p.refresh(snapshot([{ ...bot1(), listed: false, lobby_name: null }]));
  assert.match(local, /Нет в списке EU/);
  assert.doesNotMatch(local, /Лобби открыто|data-host-copy=/);
});

test('a stale snapshot, a directory failure and a failed refresh cannot leave a copyable room', async () => {
  const p = await panel();
  for (const value of [
    snapshot([bot1()], { directory: 'unknown' }),
    snapshot([bot1()], { updated_at: iso(-61000) }),
    snapshot([bot1()], { updated_at: iso(61000) }),
    snapshot(null), null,
  ]) {
    await p.refresh(snapshot([bot1()]));
    assert.match(p.cards.innerHTML, /data-host-copy=/);
    const html = await p.refresh(value);
    assert.doesNotMatch(html, /data-host-copy=|Лобби открыто/);
    await p.copy(room);
    assert.deepEqual(p.copied, []);
  }
  await p.refresh(snapshot([bot1()]));
  p.c.run('HOST_PANEL.data.updated_at=new Date(Date.now()-61000).toISOString()');
  await p.copy(room);
  assert.deepEqual(p.copied, []);
});

test('cards omit personal tag suffixes, escape unexpected data and reject wrong or malformed lobby names', async () => {
  const p = await panel();
  const html = await p.refresh(snapshot([
    { ...bot1(), nickname: 'Coral#7788', players: -1, map_title: '1.59c <img src=x>' },
    { ...bot1(), id: 'bot2', nickname: '<script>bad</script>', mmr: 1550, players: 5, lobby_name: null, listed: false },
  ]));
  assert.match(html, /<h3>Coral<\/h3>/);
  assert.doesNotMatch(html, /#7788|<script>|<img|-1 \/ 4|5 \/ 4/);
  for (const invalid of ['[MMR>1550]SurvChaos #2', room + ' extra', '[MMR>1000]SurvChaos #0', '<img src=x>']) {
    const card = await p.refresh(snapshot([{ ...bot1(), lobby_name: invalid }]));
    assert.doesNotMatch(card, /data-host-copy=|<img|Лобби открыто/);
    await p.copy(invalid);
    assert.deepEqual(p.copied, []);
  }
});

test('show only matching nicknames for a fresh public lobby, including names with the same spelling',async()=>{
  const p=await panel();
  const row={...bot1(),players:2,nicknames:['Маг','Маг']};
  const html=await p.refresh(snapshot([row]));
  assert.match(html,/<bdi>Маг<\/bdi><bdi>Маг<\/bdi>/);
  for(const patch of [
    {players:1},{nicknames:['Маг#1234','B']},{nicknames:['<img>','B']},
    {state:'countdown'},{state:'game'},{seen_at:iso(-70001)},{listed:false},{lobby_name:'other'}
  ]){
    const hidden=await p.refresh(snapshot([{...row,...patch}]));
    assert.doesNotMatch(hidden,/host-roster|Маг|#1234|<img>/);
  }
  assert.doesNotMatch(await p.refresh(snapshot([row],{directory:'unknown'})),/host-roster|Маг/);
});

test('remove nicknames between polls when the agent snapshot expires',async()=>{
  const p=await panel();
  let fire;
  p.c.context.setTimeout=(callback,ms)=>{if(ms>30000&&ms<71000)fire=callback;return 0;};
  await p.refresh(snapshot([{...bot1(),players:1,nicknames:['Example']}]));
  assert.match(p.cards.innerHTML,/Example/);
  assert.equal(typeof fire,'function');
  p.c.run('HOST_PANEL.data.bots[0].seen_at=new Date(Date.now()-71000).toISOString()');
  fire();
  assert.doesNotMatch(p.cards.innerHTML,/Example/);
  assert.match(p.cards.innerHTML,/Лобби открыто/);
});

test('a listed, occupied lobby without a verified roster uses its existing metadata line',async()=>{
  const p=await panel(),row={...bot1(),players:4};
  const html=await p.refresh(snapshot([row]));
  assert.match(html,/4 \/ 4[\s\S]*class="host-pending">Уточняем состав…<\/span>[\s\S]*host-version/);
  assert.doesNotMatch(html,/host-roster/);
  for(const patch of [{players:0},{players:null},{players:5},{listed:false},{state:'game'},{state:'countdown'}]){
    assert.doesNotMatch(await p.refresh(snapshot([{...row,...patch}])),/host-pending/);
  }
});

test('fast lists require an explicit short UTC deadline, the current lobby and a matching player count',async()=>{
  const p=await panel();
  const row={...bot1(),players:1,nicknames:['Mock'],roster_until:iso(20000)};
  for(const state of ['lobby','countdown']){
    assert.match(await p.refresh(snapshot([{...row,state}])),/<bdi>Mock<\/bdi>/);
    for(const patch of [
      {roster_until:null},{roster_until:'invalid'},{roster_until:iso(22000).slice(0,-1)},
      {roster_until:iso(-1)},{roster_until:iso(29000)},{nicknames:['Mock#1234']},
      {players:2},{listed:false},{lobby_name:'[MMR>1550]SurvChaos #101'},{state:'game'},{state:'transition'}
    ]){
      assert.doesNotMatch(await p.refresh(snapshot([{...row,state,...patch}])),/host-roster|Mock/);
    }
  }
  for(const replacement of [
    snapshot([{...bot1(),players:1,lobby_name:'[MMR>1000]SurvChaos #102'}]),
    snapshot([row],{directory:'unknown'}),snapshot([{...row,nicknames:null}]),null
  ]){
    await p.refresh(snapshot([row]));
    assert.doesNotMatch(await p.refresh(replacement),/host-roster|Mock/);
  }
});

test('each fast roster clears at its own deadline, including between polls and during countdown',async()=>{
  const p=await panel(),clock=Date.now();
  let now=clock,fire;
  p.c.context.Date=class extends Date {static now(){return now;}};
  p.c.context.setTimeout=(fn,ms)=>{if(ms===2000||ms===3000)fire=fn;return 0;};
  const row={...bot1(),state:'countdown',players:1,nicknames:['First'],roster_until:new Date(clock+2000).toISOString()};
  const other={...bot1(),id:'bot2',lobby_name:'[MMR>1550]SurvChaos #19',players:1,nicknames:['Second'],roster_until:new Date(clock+5000).toISOString()};
  await p.refresh(snapshot([row,other]));
  assert.match(p.cards.innerHTML,/First[\s\S]*Second/);
  assert.equal(typeof fire,'function');
  now+=2000;const first=fire;fire=null;first();
  assert.doesNotMatch(p.cards.innerHTML,/First/);
  assert.match(p.cards.innerHTML,/Second/);
  assert.equal(typeof fire,'function');
  now+=3000;fire();
  assert.doesNotMatch(p.cards.innerHTML,/First|Second/);
});

test('a skewed client clock uses the HTTP time, not the older directory snapshot',async()=>{
  const server=Math.floor(Date.now()/1000)*1000;
  for(const skew of [300000,-300000]){
    const p=await panel(new Date(server).toUTCString());
    p.c.context.Date=class extends Date {static now(){return server+skew;}};
    const row={...bot1(),players:1,nicknames:['Mock'],seen_at:iso(-80000)};
    const answer=offset=>snapshot([{...row,roster_until:new Date(server+offset).toISOString()}],
      {updated_at:new Date(server-18000).toISOString()});
    assert.match(await p.refresh(answer(12000)),/<bdi>Mock<\/bdi>/);
    assert.doesNotMatch(await p.refresh(answer(-1000)),/Mock/);
  }
});

test('automatic 5s polling updates clocks in place, pauses when hidden and retries only once quickly',async()=>{
  const p=await panel(),timers=new Map();
  let now=Date.now(),id=0;
  p.c.context.Date=class extends Date {static now(){return now;}};
  p.c.context.setTimeout=(fn,ms)=>{timers.set(++id,{fn,ms});return id;};
  p.c.context.clearTimeout=key=>timers.delete(key);
  const fire=async ms=>{
    const timer=p.c.run('HOST_PANEL.timer'),task=timers.get(timer);
    assert.equal(task?.ms,ms);
    timers.delete(timer);now+=ms;await task.fn();
  };
  await p.refresh(snapshot([{...bot1(),seen_at:new Date(now-1000).toISOString(),players:1,nicknames:['Mock']}]));
  const count=p.cards.writes,signal=p.signals[0].textContent;
  await fire(5000);
  assert.equal(p.requests.length,2);
  assert.equal(p.cards.writes,count);
  assert.notEqual(p.signals[0].textContent,signal);
  await p.refresh(null);
  assert.doesNotMatch(p.cards.innerHTML,/Mock/);
  await fire(1000);
  assert.equal(p.requests.length,4);
  p.c.context.document.hidden=true;
  await fire(5000);
  assert.equal(p.requests.length,4);
  assert.equal(timers.size,0);
});
