import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import { client, plain } from './web-client-helpers.js';
import { environment } from './helpers.js';

const get = async (e, path) => { const r = await worker.fetch(new Request('https://w3battle.net' + path), e); return { status: r.status, etag: r.headers.get('ETag'), body: await r.json() }; };
const player = tag => `/exports/daily/player/${encodeURIComponent(tag)}.json`;

// The database compares names without regard to case for the letters A-Z alone.
const names = ['Name#1000', 'Name#1001', 'Name#1002', 'Name#1003', 'Name#1004', 'Name#1005', 'Name#1006', 'Вася#1007', 'ÉlanŁ#1008'];
// Hosted lobbies, with a match and without, W3Champions games, a match of the map's own reports, an annulled one, a collector's
// test, and a lobby on a map that is not ranked.
function fill(e) {
  let seed = 3;
  const pick = n => Math.floor((seed = seed * 48271 % 2147483647) / 2147483647 * n);
  for (let i = 0; i < 9; i++) e.db.exec(`INSERT INTO players(id,battletag) VALUES('p${i}','${names[i]}')`);
  e.db.exec("INSERT INTO bots(id,name,collector_id) VALUES('bot','Bot','test')");
  for (let n = 0; n < 60; n++) {
    const id = 'some-match-' + String(n).padStart(4, '0'), day = `2026-12-0${1 + n % 4}`, kind = n % 6, four = [];
    while (four.length < 4) { const p = pick(9); four.includes(p) || four.push(p); }
    if (kind !== 1) {
      e.db.exec(`INSERT INTO matches(id,map_version,map_name,ranked,status,created_at) VALUES('${id}','1.59c','Survival Chaos Reborn',${kind === 4 ? 0 : 1},'pending','${day} 10:00:00')`);
      four.forEach((p, slot) => e.db.exec(`INSERT INTO match_players(match_id,slot,player_id,game_name) VALUES('${id}',${slot},'p${p}','N${p}');
        INSERT INTO reports(match_id,player_id,result) VALUES('${id}','p${p}','${slot ? 'LOSS' : 'WIN'}')`));
      e.db.exec(`UPDATE matches SET status='${kind === 3 ? 'void' : 'validated'}',finalized_at='${day} 10:30:00' WHERE id='${id}'`);
    }
    if (kind === 2) e.db.exec(`INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at) VALUES('${String(n).padStart(24, 'a')}','${id}',${n},'${day}T09:00:00.000Z','${day}T09:20:00.000Z',0)`);
    if (kind < 2 || kind === 5) {
      e.db.exec(`INSERT INTO bot_games(id,bot_id,game_name,map_name,map_version,started_at,payload_hash,ladder_match_id)
        VALUES('lobby-${n}','bot','Lobby','${kind === 5 && n % 4 ? 'Another map' : 'Survival Chaos Reborn'}','1.59c','${day}T11:00:00.000Z','${'a'.repeat(64)}',${kind === 1 ? 'NULL' : `'${id}'`})`);
      four.forEach((p, slot) => e.db.exec(`INSERT INTO bot_game_players(game_id,slot,player_id,display_name,role) VALUES('lobby-${n}',${slot},'p${p}','N${p}','player')`));
    }
  }
}

test("a player's games are those of the days that have the player in them, and are found by the player's own rows", async t => {
  const e = await environment(t), prepare = e.DB.prepare, sql = [];
  fill(e);
  const days = (await get(e, '/exports/daily/index.json')).body.days, all = [];
  for (const { date } of days) all.push(...(await get(e, `/exports/daily/${date}.json?view=site`)).body.matches);
  assert.ok(days.length === 4 && all.length === 40 && all.some(m => m.status === 'void') && all.some(m => m.status === 'untracked') && all.some(m => m.source === 'w3c'));
  const byId = (a, b) => a.id < b.id ? -1 : 1;
  for (let i = 0; i < 9; i++) {
    const tag = names[i], { status, body } = await get(e, player(i % 2 || i > 6 ? tag : tag.toUpperCase()));
    assert.equal(status, 200);
    assert.deepEqual(body.matches.sort(byId), all.filter(m => m.players.some(p => p.battletag === tag)).sort(byId), tag);
    assert.ok(body.total_matches === body.matches.length && body.matches.length > 5);
  }
  assert.deepEqual((await get(e, player('Nobody#1234'))).body.matches, []);
  for (const bad of ['Name', 'Name#12', '%']) assert.equal((await get(e, '/exports/daily/player/' + (bad === '%' ? bad : encodeURIComponent(bad)) + '.json')).status, 400, bad);
  e.DB.prepare = text => { sql.push(text); return prepare(text); };
  await get(e, player('Name#1001'));
  const read = sql.filter(text => /FROM players p CROSS JOIN match_players|selected h ORDER BY/.test(text));
  assert.equal(read.length, 2);
  // Asked for again, the games come from the edge while they stand as they did, whatever happens in anybody else's.
  const edge = new Map(), key = r => r.url;
  globalThis.caches = { default: { match: async r => edge.get(key(r))?.clone(), put: async (r, answer) => { edge.set(key(r), answer.clone()); }, delete: async r => edge.delete(key(r)) } };
  t.after(() => { delete globalThis.caches; });
  const heavy = async () => { sql.length = 0; const { body } = await get(e, player('Вася#1007')); return [body.total_matches, sql.filter(text => /selected h ORDER BY/.test(text)).length]; };
  const [games, times] = await heavy();
  assert.equal(times, 1);
  e.db.exec("UPDATE export_revision SET revision=revision+1");
  assert.deepEqual(await heavy(), [games, 0]);
  e.db.exec("UPDATE matches SET status='void' WHERE id=(SELECT match_id FROM match_players WHERE player_id='p7' LIMIT 1)");
  assert.deepEqual(await heavy(), [games, 1]);
  for (const text of read) {
    const plan = e.db.prepare('EXPLAIN QUERY PLAN ' + text).all().map(r => r.detail);
    assert.deepEqual(plan.filter(step => /^SCAN (?!json_each|picked|selected|h$|h |export_history|history|\(|l$|value|CONSTANT|r\b|c\b)/.test(step)), [], plan.join('\n'));
    assert.ok(!plan.some(step => /^SCAN (matches|m|bot_games|g|history_games|mp|gp|p)\b/.test(step)), plan.join('\n'));
  }
});

test("the player's page asks for that player's games, once, and for the history only where no answer comes", async () => {
  const game = (id, tag, status = 'validated', at = 1) => ({ id, status, created_at: `2026-12-0${at}T00:00:00Z`, map_version: '1.59c', statistics: null, players: [{ slot: 0, battletag: tag }] });
  const open = async (answers = true) => {
    const asked = [], c = await client({ fetcher: async url => { asked.push(decodeURIComponent(String(url)).replace('https://w3battle.net', ''));
      return answers ? { ok: true, status: 200, json: async () => ({ matches: [game('old', 'Me#1'), game('hid', 'Me#1', 'void', 2), game('new', 'Me#1', 'validated', 3)] }) } : { ok: false, status: 503, json: async () => ({}) }; } });
    c.run('histories = 0; loadMatches = async () => { histories++; return MS.list; }');
    return { c, asked, games: async tag => (await c.get('playerGames')(tag)).map(m => m.id) };
  };
  const p = await open();
  assert.deepEqual(plain(await p.games('Me#1')), ['new', 'old']);
  assert.deepEqual(plain(await p.games('me#1')), ['new', 'old']);
  assert.deepEqual([p.asked, p.c.run('histories')], [['/exports/daily/player/Me#1.json'], 0], 'drawn twice, asked once');
  p.c.run('AUTH.user = { role: "moderator", battletag: "M#1" }');
  assert.deepEqual(plain(await p.games('Me#1')), ['new', 'hid', 'old'], 'staff see the void ones');
  const held = 'MS.list = [{ id: "kept", status: "validated", t: 1, players: [{ tag: "Me#1" }] }, { id: "other", status: "validated", t: 1, players: [{ tag: "You#1" }] }];';
  p.c.run(held + 'MS.done = true; MS.stale = false; MS.checkedAt = Date.now();');
  assert.deepEqual(plain(await p.games('Me#1')), ['kept']);
  const none = await open(false);
  none.c.run(held);
  assert.deepEqual([plain(await none.games('Me#1')), none.c.run('histories')], [['kept'], 1]);
});

test('the newest games of a kind are read from the newest days, and from the whole history only when those have too few', async () => {
  const days = ['2026-12-07', '2026-12-06', '2026-12-05', '2026-12-04', '2026-12-03', '2026-12-02', '2026-12-01'], asked = [];
  const c = await client({ fetcher: async url => { const path = String(url).replace('https://w3battle.net', ''), date = /\d{4}-\d\d-\d\d/.exec(path)?.[0]; asked.push(date ?? 'index');
    return { ok: true, status: 200, json: async () => date ? { matches: [{ id: date, status: 'validated', created_at: date + 'T00:00:00Z', map_version: '1.59c', statistics: null, players: [{ slot: 0, battletag: 'Me#1' }] }] } : { days: days.map(d => ({ date: d, url: '/exports/daily/' + d + '.json' })) } }; } });
  c.run("histories = 0; loadMatches = async () => { histories++; return [1, 2, 3, 4, 5, 6, 7].map((n) => ({ id: 'whole' + n, status: 'validated', t: n, players: [] })); }");
  const newest = async count => (await c.get('newestGames')(count, () => true)).map(m => m.id);
  assert.deepEqual(plain(await newest(3)), days.slice(0, 3));
  assert.deepEqual([asked, c.run('histories')], [['index', ...days.slice(0, 3)], 0]);
  assert.deepEqual([plain(await newest(6)), c.run('histories')], [['whole7', 'whole6', 'whole5', 'whole4', 'whole3', 'whole2'], 1]);
  // What is in memory counts while it was lately checked, and after the page's own correction it is read anew.
  c.run("MS.list = []; MS.done = true; MS.stale = false; MS.checkedAt = Date.now() - 3600000"), asked.length = 0;
  await newest(1);
  assert.equal(asked.length, 2);
  c.run('MS.exact = true'), await newest(1);
  assert.equal(c.run('histories'), 2);
});
