import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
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
  assert.match(p.requests[0], /\/v1\/bots\?source=host$/);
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

const hostRoom = '[MMR>1550]SurvChaos #127';
const hostRow = (patch = {}) => ({
  ...bot1(), listed: null, lobby_name: null, host_lobby: room,
  roster_until: iso(18000), nicknames: null, ...patch,
});
const hosts = (rows, stamp = iso()) => snapshot(rows, { source: 'host', directory: 'unknown', updated_at: stamp });

test('one on-demand host response handles both rooms without a directory verdict or quick retry', async () => {
  const p = await panel();
  const delays = [];
  p.c.context.setTimeout = (fn, ms) => { delays.push(ms); return delays.length; };
  const full = hostRow({ id: 'bot2', mmr: 1550, host_lobby: hostRoom, players: 4, nicknames: ['One', 'Two', 'Три', '四'] });
  const value = hosts([full, hostRow()]);
  const cards = await p.refresh(value);
  assert.equal(p.requests.length, 1);
  assert.match(p.requests[0], /\/v1\/bots\?source=host$/);
  assert.ok(delays.some(ms => ms > 4000 && ms <= 5000));
  assert.ok(!delays.includes(1000));
  assert.match(cards, /Лобби у хоста[\s\S]*0 \/ 4[\s\S]*Лобби заполнено[\s\S]*4 \/ 4/);
  assert.match(cards, /<bdi>One<\/bdi><bdi>Two<\/bdi><bdi>Три<\/bdi><bdi>四<\/bdi>/);
  assert.equal(cards.match(/data-host-copy=/g).length, 2);
  assert.doesNotMatch(cards, /списке EU|Лобби открыто|Уточняем состав/);
  assert.match(p.label.textContent, /^Данные хостов · \d\d:\d\d:\d\d$/);
  await p.copy(room);
  await p.copy(hostRoom);
  assert.deepEqual(p.copied, [room, hostRoom]);
  p.c.run("lang='en'");
  assert.match(await p.refresh(hosts([hostRow(), { ...full, state: 'countdown' }])), /Hosted lobby[\s\S]*Starting/);
  assert.match(p.label.textContent, /^Host data · /);
});

// A text without its row in the catalogue is shown in English to eight languages.
test('every text of the panel has its row in the catalogue of translations', async () => {
  const read = file => fs.readFile(new URL('../web/' + file, import.meta.url), 'utf8');
  const source = await read('modules/39-design2-10-bots.js'), rows = new Set(JSON.parse(await read('translations/interface.json')).sources);
  const texts = [...source.matchAll(/\bbotText\('[^']+','([^']+)'\)/g)].map(found => found[1]);
  assert.equal(texts.length, source.split(/\bbotText\(/).length - 1, 'both texts are written in the call itself');
  assert.deepEqual(texts.filter(text => !rows.has(text)), []);
  const p = await panel();
  p.c.run("lang='de'");
  assert.match(await p.refresh(hosts([hostRow()])), /Lobby gehostet/);
  assert.match(p.label.textContent, /^Host-Daten · /);
});

test('a stale, mixed or invalid host packet cannot supply a room, count or names', async () => {
  const p = await panel();
  const row = hostRow({ players: 1, nicknames: ['Guest'], listed: true, lobby_name: room });
  for (const patch of [
    { host_lobby: null }, { host_lobby: hostRoom }, { host_lobby: room + ' extra' },
    { host_lobby: '[MMR>1000]SurvChaos #0' }, { host_lobby: '[MMR>1000]SurvChaos #4294967296' },
    { region: 'US' }, { mmr: 1550 }, { seen_at: iso(-121000) }, { seen_at: iso(7000) },
    { roster_until: undefined }, { roster_until: null }, { roster_until: iso(-1) },
    { roster_until: iso(28000) }, { roster_until: iso(20000).slice(0, -1) },
    { nicknames: ['Guest#1234'] }, { nicknames: ['<img>'] }, { nicknames: null },
    { players: 0 }, { players: 2 }, { players: '1' }, { players: 5 }, { state: 'game' },
    { state: 'transition' }, { state: 'countdown', roster_until: iso(-1) },
  ]) {
    const cards = await p.refresh(hosts([{ ...row, ...patch }]));
    assert.doesNotMatch(cards, /data-host-copy=|Guest|<img>|host-roster|SurvChaos|[0-9] \/ 4|Старт игры/);
    await p.copy(room);
  }
  assert.deepEqual(p.copied, []);
  const stale = await p.refresh(hosts([row], iso(-15000)));
  assert.doesNotMatch(stale, /data-host-copy=|Guest|1 \/ 4/); // More than 25s after this packet was issued.
  const fallback = hostRow({ host_lobby: null, roster_until: undefined, players: 2 });
  const count = await p.refresh(hosts([fallback]));
  assert.match(count, /2 \/ 4/);
  assert.doesNotMatch(count, /data-host-copy=|host-roster|Лобби у хоста/);
  for (const patch of [{ seen_at: iso(-121000) }, { nicknames: ['A', 'B'] }, { roster_until: iso(-1) }]) {
    assert.doesNotMatch(await p.refresh(hosts([{ ...fallback, ...patch }])), /2 \/ 4|host-roster/);
  }
});

test('an empty host room and an occupied countdown expire independently, including queued copy clicks', async () => {
  const clock = Math.floor(Date.now() / 1000) * 1000;
  const p = await panel(new Date(clock).toUTCString());
  let now = clock + 300000, id = 0;
  const timers = new Map(), stamp = ms => new Date(clock + ms).toISOString();
  p.c.context.Date = class extends Date { static now() { return now; } };
  p.c.context.setTimeout = (fn, ms) => { timers.set(++id, { fn, ms }); return id; };
  p.c.context.clearTimeout = key => timers.delete(key);
  const expire = ms => {
    const task = timers.get(p.c.run('HOST_PANEL.expiry'));
    assert.equal(task?.ms, ms);
    now += ms;
    task.fn();
  };
  const value = hosts([
    hostRow({ seen_at: stamp(-500), roster_until: stamp(2000) }),
    hostRow({ id: 'bot2', mmr: 1550, host_lobby: hostRoom, seen_at: stamp(-500), state: 'countdown',
      roster_until: stamp(4000), players: 1, nicknames: ['Guest'] }),
  ], stamp(0));
  assert.match(await p.refresh(value), /0 \/ 4[\s\S]*Старт игры[\s\S]*1 \/ 4[\s\S]*Guest/);
  expire(1000); // HTTP Date rounded up to the next second.
  assert.doesNotMatch(p.cards.innerHTML, /#101|0 \/ 4/);
  assert.match(p.cards.innerHTML, /#127[\s\S]*Guest/);
  expire(2000);
  assert.doesNotMatch(p.cards.innerHTML, /host-roster|Guest|data-host-copy=|SurvChaos|1 \/ 4|Старт игры/);
  assert.equal(p.requests.length, 1);
  await p.copy(room);
  await p.copy(hostRoom);
  assert.deepEqual(p.copied, []);
});
