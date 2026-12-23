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

async function panel() {
  const copied = [], requests = [];
  let answer;
  const c = await client({
    AbortController, navigator: { clipboard: { writeText: async value => copied.push(value) } },
    fetcher: async url => {
      requests.push(String(url));
      return { ok: !!answer, status: answer ? 200 : 503, json: async () => answer };
    },
  });
  const cards = { innerHTML: '', contains: () => false }, label = { textContent: '' };
  const nodes = { '.host-cards': cards, '.host-check span': label, '[data-host-refresh]': { setAttribute() {} } };
  c.context.testPanel = { querySelector: s => nodes[s] };
  c.run("lang='ru'; HOST_PANEL.root=testPanel");
  return {
    c, copied, requests, cards, label,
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
