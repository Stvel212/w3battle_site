import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { fixture, webRequest } from './web-auth-helpers.js';

// The router reads the clock itself; `now` pins it for one request.
async function call(env, path, options = {}) {
  const request = webRequest(path, options), clock = Date.now;
  if (options.now) Date.now = () => options.now;
  try {
    return await webRoute(request, env, env.DB, new URL(request.url));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status);
  } finally {
    Date.now = clock;
  }
}
const save = (env, user, body) => call(env, '/tierlists/save', { method: 'POST', user, body });
const row = (name, items, color = '#ff7f7f') => ({ name, color, items });
const races = { title: 'My races', kind: 'race',
  tiers: [row('S', ['A196', 'A198']), row('Сильный', ['A193'], '#ffdf7f'), row('Жижа', ['A19J'], '#bfff7f'), row('D', [])] };
const bonuses = { title: 'Orc bonuses', kind: 'bonus', race: 'A193', tiers: [row('Top', ['obar']), row('Meh', ['ncb1', 'ofrt', 'x00|'])] };
const rows = (tiers, extra = {}) => ({ ...races, tiers, ...extra });

test('signed-in players save tier lists that everyone reads', async t => {
  const env = await fixture(t);
  assert.equal((await save(env, undefined, races)).status, 401);
  const first = await (await save(env, 'alice', races)).json();
  assert.deepEqual(first.list.tiers, races.tiers);
  assert.equal(first.list.by, 'alice#1234');
  assert.equal(first.list.mine, true);
  const second = await (await save(env, 'bob', bonuses)).json();
  assert.equal(second.list.race, 'A193');

  const all = await (await call(env, '/tierlists/list')).json();
  assert.deepEqual(all.lists.map(l => [l.title, l.by, l.mine, l.canDelete]),
    [['Orc bonuses', 'bob#1234', false, false], ['My races', 'alice#1234', false, false]]);
  assert.equal(all.more, false);
  assert.deepEqual((await (await call(env, '/tierlists/list?kind=race')).json()).lists.map(l => l.id), [first.list.id]);
  assert.deepEqual((await (await call(env, '/tierlists/list?kind=bonus&race=A193')).json()).lists.map(l => l.id), [second.list.id]);
  assert.deepEqual((await (await call(env, '/tierlists/list?by=ALICE%231234', { user: 'alice' })).json()).lists
    .map(l => [l.id, l.mine]), [[first.list.id, true]]);
  const one = await (await call(env, `/tierlists/get?id=${second.list.id}`, { user: 'moderator' })).json();
  assert.deepEqual([one.list.title, one.list.mine, one.list.canDelete], ['Orc bonuses', false, true]);
  assert.equal((await call(env, '/tierlists/get?id=999')).status, 404);
  assert.equal((await call(env, '/tierlists/get?id=abc')).status, 400);
  assert.equal((await call(env, '/tierlists/list?kind=hero')).status, 400);
});

test('tier lists reject malformed content', async t => {
  const env = await fixture(t);
  for (const body of [
    { ...races, title: '' }, { ...races, title: 'x'.repeat(81) }, { ...races, title: 'a\nb' }, { ...races, kind: 'hero' },
    { ...bonuses, race: 5 }, { ...bonuses, race: 'toolong' }, rows([]), rows({}), rows([row('S', [])]),
    rows(Array.from({ length: 11 }, (_, i) => row('T' + i, i ? [] : ['A196']))), rows([row('', ['A196'])]),
    rows([row('x'.repeat(33), ['A196'])]), rows([row('a\nb', ['A196'])]), rows([row('S', ['A196'], 'red')]),
    rows([row('S', ['A196'], '#FF0000')]), rows([row('S', ['A196']), row('A', ['A196'])]), rows([row('S', ['abc'])]), rows([row('S', ['ab+c'])]), rows([row('S', ['A196'])], { version: 'x'.repeat(25) }), rows([row('S', ['A196'])], { version: '<b>' }),
    rows([row('S', 'A196')]), rows([null]), rows([row('S', Array.from({ length: 301 }, (_, i) => 'x' + String(i).padStart(3, '0')))]),
  ]) assert.equal((await save(env, 'alice', body)).status, 400, JSON.stringify(body));
  const response = await call(env, '/tierlists/save', { method: 'POST', user: 'alice', body: races, originHeader: 'https://evil.example' });
  assert.equal(response.status, 403);
  env.db.prepare('UPDATE web_users SET mute_until=? WHERE battletag=?').run(Date.now() + 60000, 'alice#1234');
  assert.equal((await save(env, 'alice', races)).status, 403);
});

test('only the author edits a list; the author and staff delete it', async t => {
  const env = await fixture(t);
  const { list } = await (await save(env, 'alice', races)).json();
  assert.equal((await save(env, 'bob', { ...races, id: list.id, title: 'Hijack' })).status, 403);
  assert.equal((await save(env, 'admin', { ...races, id: list.id, title: 'Hijack' })).status, 403);
  const edited = await (await save(env, 'alice', { ...bonuses, id: list.id, title: 'Renamed' })).json();
  assert.deepEqual([edited.list.id, edited.list.title, edited.list.kind, edited.list.race], [list.id, 'Renamed', 'bonus', 'A193']);
  assert.equal((await save(env, 'alice', { ...races, id: 999 })).status, 404);

  const remove = (user, id) => call(env, '/tierlists/delete', { method: 'POST', user, body: { id } });
  assert.equal((await remove('bob', list.id)).status, 403);
  assert.equal((await remove('moderator', list.id)).status, 200);
  assert.equal((await call(env, `/tierlists/get?id=${list.id}`)).status, 404);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='tierlist.delete'").get().n, 1);
  assert.equal((await remove('moderator', list.id)).status, 404);

  const own = (await (await save(env, 'bob', races)).json()).list;
  assert.equal((await remove('bob', own.id)).status, 200);
  assert.deepEqual((await (await call(env, '/tierlists/list')).json()).lists, []);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='tierlist.delete'").get().n, 1);
});

test('lists name their map version and rank tower upgrades and bonus doubles', async t => {
  const env = await fixture(t);
  const tower = await (await save(env, 'alice', { title: 'Orc towers', kind: 'tower', race: 'A193', version: '1.59a fix5',
    tiers: [row('S+', ['Roen', 'RM1}'])] })).json();
  assert.deepEqual([tower.list.kind, tower.list.race, tower.list.version, tower.list.tiers[0].items], ['tower', 'A193', '1.59a fix5', ['Roen', 'RM1}']]);
  const doubles = await (await save(env, 'alice', { title: 'Orc doubles', kind: 'combo', race: 'A193', version: '1.58',
    tiers: [row('S+', ['ofrt+obar']), row('S', ['ncb1+obar'])] })).json();
  assert.deepEqual(doubles.list.tiers.map(r => r.items), [['obar+ofrt'], ['ncb1+obar']], 'a double is stored in code order');
  // Every double of a race's twelve bonuses (66) fits in one list.
  const codes = Array.from({ length: 12 }, (_, i) => 'bn' + String(i).padStart(2, '0'));
  const all = codes.flatMap((a, i) => codes.slice(i + 1).map(b => a + '+' + b));
  assert.equal((await save(env, 'alice', { title: 'Every double', kind: 'combo', race: 'A196', version: '1.59a fix5', tiers: [row('S', all.slice(0, 30)), row('A', all.slice(30))] })).status, 200);
  const many = Array.from({ length: 301 }, (_, i) => 'A193:b' + String(i).padStart(3, '0'));
  assert.deepEqual(await (await save(env, 'alice', { title: 'x', kind: 'bonus', tiers: [row('S', many)] })).json(), { error: 'too_many_items' });
  for (const items of [['obar'], ['obar+obar'], ['a+b'], ['obar+ofrt+ncb1'], ['obar+ofrt', 'ofrt+obar']])
    assert.equal((await save(env, 'alice', { title: 'x', kind: 'combo', race: 'A193', tiers: [row('S', items)] })).status, 400, items.join());
  const mixed = await (await save(env, 'alice', { title: 'All bonuses', kind: 'bonus', tiers: [row('S', ['A193:obar', 'A196:obar', 'A196:nef0'])] })).json();
  assert.deepEqual([mixed.list.race, mixed.list.tiers[0].items], ['', ['A193:obar', 'A196:obar', 'A196:nef0']], 'races mix; a shared bonus is one item per race');
  const pairs = await (await save(env, 'alice', { title: 'Doubles', kind: 'combo', tiers: [row('S', ['A193:ofrt+obar', 'A196:obar+ofrt'])] })).json();
  assert.deepEqual(pairs.list.tiers[0].items, ['A193:obar+ofrt', 'A196:obar+ofrt']);
  for (const [kind, items] of [['combo', ['A193:obar+ofrt', 'A193:ofrt+obar']], ['bonus', ['bad:obar']], ['bonus', ['A193:']], ['race', ['A193:A196']], ['bonus', ['A193:ob:r']]])
    assert.equal((await save(env, 'alice', { title: 'x', kind, tiers: [row('S', items)] })).status, 400, items.join());
  assert.equal((await save(env, 'alice', { title: 'x', kind: 'tower', race: 'bad', tiers: [row('S', ['Roen'])] })).status, 400);
  assert.equal((await save(env, 'alice', { ...races, kind: 'race', tiers: [row('S', ['obar+ofrt'])] })).status, 400, 'doubles only in double lists');
  assert.equal((await (await save(env, 'alice', races)).json()).list.version, '');
  const ids = async q => (await (await call(env, '/tierlists/list?' + q)).json()).lists.map(l => l.title);
  assert.deepEqual(await ids('version=1.58'), ['Orc doubles']);
  assert.deepEqual(await ids('kind=tower'), ['Orc towers']);
  assert.deepEqual(await ids('kind=combo&race=A193&version=1.58'), ['Orc doubles']);
  assert.equal((await call(env, '/tierlists/list?version=%3Cb%3E')).status, 400);
});

test('a player keeps one races list per version and one list per race of the others; the site groups lists by author', async t => {
  const env = await fixture(t);
  let now = Date.now();
  const v = '1.59a fix5', put = (user, body) => call(env, '/tierlists/save', { method: 'POST', user, body: { version: v, ...body }, now: now += 1000 });
  const first = (await (await put('alice', races)).json()).list;
  const again = await put('alice', { ...races, title: 'Second' });
  assert.equal(again.status, 409);
  assert.deepEqual(await again.json(), { error: 'exists', id: first.id });
  assert.equal((await put('alice', { ...races, version: '1.58' })).status, 200, 'another version is another list');
  const bonus = (await (await put('alice', { title: 'B', kind: 'bonus', tiers: [row('S', ['A193:obar'])] })).json()).list;
  assert.deepEqual(await (await put('alice', { ...races, id: bonus.id })).json(), { error: 'exists', id: first.id }, 'an edit cannot make a second races list');
  assert.equal((await put('alice', { ...races, id: first.id, title: 'Renamed' })).status, 200);
  const orc = { title: 'Orc', kind: 'bonus', race: 'A193', tiers: [row('S', ['A193:obar'])] };
  assert.equal((await put('alice', orc)).status, 200, 'a list of one race beside the mixed one');
  assert.equal((await put('alice', { ...orc, race: 'A196', tiers: [row('S', ['A196:hgtw'])] })).status, 200, 'and one per race');
  assert.equal((await put('alice', orc)).status, 409, 'but not two of one race');
  await call(env, '/tierlists/delete', { method: 'POST', user: 'alice', body: { id: (await (await call(env, '/tierlists/list?kind=bonus&race=A193', { user: 'alice' })).json()).lists[0].id } });
  await call(env, '/tierlists/delete', { method: 'POST', user: 'alice', body: { id: (await (await call(env, '/tierlists/list?kind=bonus&race=A196', { user: 'alice' })).json()).lists[0].id } });
  await put('bob', { title: 'T', kind: 'tower', race: 'A193', tiers: [row('S', ['Roen'])] });

  const authors = async q => (await (await call(env, '/tierlists/authors' + q)).json()).authors;
  const all = await authors('');
  assert.deepEqual(all.map(a => [a.by, a.counts, a.preview.kind]), [
    ['bob#1234', { race: 0, bonus: 0, combo: 0, tower: 1 }, 'tower'],
    ['alice#1234', { race: 2, bonus: 1, combo: 0, tower: 0 }, 'race']]);
  assert.equal(all[1].preview.title, 'Renamed', 'the newest races list previews the author');
  assert.deepEqual((await authors('?kind=bonus')).map(a => [a.by, a.preview.kind]), [['alice#1234', 'bonus']]);
  assert.deepEqual((await authors('?version=1.58')).map(a => [a.by, a.counts.race]), [['alice#1234', 1]]);
  assert.equal((await call(env, '/tierlists/authors?kind=x')).status, 400);
});

test('admins pin tier lists to the top', async t => {
  const env = await fixture(t);
  const a = (await (await save(env, 'alice', races)).json()).list, b = (await (await save(env, 'bob', bonuses)).json()).list;
  const pin = (user, body, now) => call(env, '/tierlists/pin', { method: 'POST', user, body, now });
  assert.equal((await pin('moderator', { id: a.id })).status, 403);
  assert.equal((await pin('alice', { id: a.id })).status, 403);
  assert.equal((await pin('admin', { id: 999 })).status, 404);
  const pinned = await (await pin('admin', { id: a.id }, 1000)).json();
  assert.deepEqual([pinned.list.pinned, pinned.list.canPin], [true, true]);
  assert.equal((await pin('admin', { id: a.id }, 1500)).status, 200, 'pinning twice is harmless');
  await pin('owner', { id: b.id }, 2000);
  const list = async q => (await (await call(env, '/tierlists/pinned' + q)).json()).lists.map(l => l.id);
  assert.deepEqual(await list(''), [b.id, a.id]);
  assert.deepEqual(await list('?kind=race'), [a.id]);
  await pin('admin', { id: b.id, pin: false });
  assert.deepEqual(await list(''), [a.id]);
  const viewed = (await (await call(env, `/tierlists/get?id=${a.id}`, { user: 'alice' })).json()).list;
  assert.deepEqual([viewed.pinned, viewed.canPin], [true, false]);
  const log = env.db.prepare("SELECT action FROM web_audit WHERE action LIKE 'tierlist.%' ORDER BY id").all().map(r => r.action);
  assert.deepEqual(log, ['tierlist.pin', 'tierlist.pin', 'tierlist.unpin']);
});

test('the averages blend authors by platform and rating', async t => {
  const env = await fixture(t);
  const player = env.db.prepare('INSERT INTO players(id,battletag,mmr,mmr_games,w3c_mmr,w3c_mmr_games) VALUES(?,?,?,?,?,?)');
  player.run('p1', 'alice#1234', 1700, 20, 1500, 0);
  player.run('p2', 'bob#1234', 1400, 5, 1900, 12);
  const v = { version: '1.59' };
  await save(env, 'alice', { ...races, ...v, tiers: [row('S', ['A196']), row('A', ['A198']), row('D', ['A193'])] });
  await save(env, 'bob', { ...races, ...v, tiers: [row('S', ['A198']), row('A', []), row('D', ['A196'])] });
  await save(env, 'moderator', { ...races, ...v, tiers: [row('S', ['A193'])] });
  await save(env, 'alice', { ...races, version: '1.58', tiers: [row('S', ['A19J'])] });
  const avg = async q => (await (await call(env, '/tierlists/average?kind=race&version=1.59' + q)).json());
  const all = await avg('');
  assert.deepEqual([all.lists, all.authors], [3, 3]);
  assert.deepEqual(all.items, [{ c: 'A198', score: 0.75, n: 2, lists: 2 }, { c: 'A193', score: 0.5, n: 2, lists: 2 }, { c: 'A196', score: 0.5, n: 2, lists: 2 }]);
  assert.deepEqual((await avg('&platform=bnet')).items.map(i => [i.c, i.score]), [['A198', 0.75], ['A196', 0.5], ['A193', 0]]);
  const bnet = await avg('&platform=bnet&min=1600');
  assert.deepEqual([bnet.authors, bnet.items.map(i => [i.c, i.score])], [1, [['A196', 1], ['A198', 0.5], ['A193', 0]]]);
  const w3c = await avg('&platform=w3c');
  assert.deepEqual([w3c.authors, w3c.items.map(i => [i.c, i.score])], [1, [['A198', 1], ['A196', 0]]]);
  assert.equal((await avg('&min=1800')).authors, 1, 'without a platform the higher rating counts');
  assert.equal((await avg('&max=1750')).authors, 1);
  for (const q of ['&platform=x', '&min=abc', '&min=-1', '&max=20000']) assert.equal((await call(env, '/tierlists/average?kind=race' + q)).status, 400, q);
});

test('an item of an author\'s two lists counts the player once and both lists', async t => {
  const env = await fixture(t);
  const v = { version: '1.59', kind: 'bonus', title: 'Bonuses' };
  await save(env, 'alice', { ...v, race: 'A193', tiers: [row('S', ['obar']), row('D', ['ncb1'])] });
  await save(env, 'alice', { ...v, race: '', tiers: [row('S', ['A193:ncb1']), row('D', ['A193:obar'])] });
  await save(env, 'bob', { ...v, race: 'A193', tiers: [row('S', ['obar'])] });
  const d = await (await call(env, '/tierlists/average?kind=bonus&version=1.59')).json();
  assert.deepEqual([d.lists, d.authors], [3, 2]);
  assert.deepEqual(d.items, [{ c: 'A193:obar', score: 0.75, n: 2, lists: 3 }, { c: 'A193:ncb1', score: 0.5, n: 1, lists: 2 }]);
});

test('everyone reads tier lists; any signed-in player makes them', async t => {
  const env = await fixture(t);
  const { list } = await (await save(env, 'alice', races)).json();
  assert.deepEqual((await (await call(env, '/tierlists/list')).json()).lists.map(l => l.id), [list.id]);
  assert.equal((await (await call(env, `/tierlists/get?id=${list.id}`)).json()).list.by, 'alice#1234');
});

test('the tier list pages open at clean addresses', async t => {
  const { isPageRequest } = await import('../src/worker.js');
  const headers = { 'Sec-Fetch-Dest': 'document', 'Sec-Fetch-Mode': 'navigate' };
  for (const path of ['/tiers', '/tiers/new', '/tiers/12', '/tiers/12/edit'])
    assert.equal(isPageRequest(new Request('https://w3battle.net' + path, { headers }), new URL('https://w3battle.net' + path)), true, path);
  const api = new Request('https://w3battle.net/tierlists/list', { headers: { 'Sec-Fetch-Dest': 'empty', 'Sec-Fetch-Mode': 'cors' } });
  assert.equal(isPageRequest(api, new URL(api.url)), false);
});
test('one vote per account ranks lists and exposes only actual voters',async t=>{
  const env=await fixture(t);
  const a=(await (await save(env,'alice',races)).json()).list;
  const b=(await (await save(env,'bob',bonuses)).json()).list;
  const vote=(user,on,id=a.id)=>call(env,'/tierlists/like',{method:'POST',user,body:{id,on}});
  assert.equal((await vote(undefined,true)).status,401);
  for(const user of ['bob','bob','alice'])assert.equal((await vote(user,true)).status,200);
  const data=await (await call(env,'/tierlists/authors',{user:'bob'})).json();
  assert.equal(data.authors[0].preview.id,a.id);
  assert.equal(data.authors[0].preview.likes,2);
  assert.equal(data.authors[0].preview.liked,true);
  assert.equal((await (await vote('bob',true,b.id)).json()).list.likes,1);
  assert.equal((await (await vote('bob',false)).json()).list.likes,1);
  assert.deepEqual((await (await call(env,'/tierlists/likers?id='+b.id)).json()).players,['bob#1234']);
  assert.equal((await (await vote('bob',false,b.id)).json()).list.likes,0);
  assert.deepEqual((await (await call(env,'/tierlists/likers?id='+a.id)).json()).players,['alice#1234']);
});

test('a player names their card; the nickname stays beside it and staff may take the name away', async t => {
  const env = await fixture(t);
  await save(env, 'alice', races);
  const name = (user, body) => call(env, '/tierlists/card', { method: 'POST', user, body });
  const shown = async () => (await (await call(env, '/tierlists/authors')).json()).authors.map(a => [a.by, a.name]);
  assert.deepEqual(await shown(), [['alice#1234', null]]);
  assert.equal((await name(undefined, { title: 'Meta' })).status, 401);
  for (const title of ['x'.repeat(81), 'a\nb', 5]) assert.equal((await name('alice', { title })).status, 400);
  assert.deepEqual(await (await name('alice', { title: '  Patch 1.59 meta ' })).json(), { ok: true, name: 'Patch 1.59 meta' });
  assert.deepEqual(await shown(), [['alice#1234', 'Patch 1.59 meta']]);
  assert.deepEqual(await (await call(env, '/tierlists/card?by=alice%231234')).json(), { name: 'Patch 1.59 meta' });
  assert.equal((await name('bob', { by: 'alice#1234', title: '' })).status, 403);
  assert.equal((await name('moderator', { by: 'alice#1234', title: 'Mine now' })).status, 403);
  assert.deepEqual(await (await name('moderator', { by: 'alice#1234', title: '' })).json(), { ok: true, name: null });
  assert.deepEqual(await shown(), [['alice#1234', null]]);
  assert.equal(env.db.prepare("SELECT details FROM web_audit WHERE action='tiercard.clear'").get().details, 'Patch 1.59 meta');
  await name('alice', { title: 'Again' });
  assert.deepEqual(await (await name('alice', { title: '' })).json(), { ok: true, name: null });
  assert.deepEqual(await (await call(env, '/tierlists/card?by=alice%231234')).json(), { name: null });
});

test('a tier list carries a description and notes on its items', async t => {
  const env = await fixture(t);
  const body = { ...races, note: '## Why\n- **Undead** is strong', notes: { A196: 'Best late game.', A193: ' Early rush ', A19X: 'not ranked', A198: '' } };
  const { list } = await (await save(env, 'alice', body)).json();
  assert.equal(list.note, '## Why\n- **Undead** is strong');
  assert.deepEqual(list.notes, { A196: 'Best late game.', A193: 'Early rush' }, 'notes of unranked items and empty ones drop');
  const again = await (await save(env, 'alice', { ...body, id: list.id, note: '', notes: {} })).json();
  assert.deepEqual([again.list.note, again.list.notes], ['', {}]);
  const doubles = await (await save(env, 'alice', { title: 'D', kind: 'combo', race: 'A193', tiers: [row('S', ['A193:ofrt+obar'])], notes: { 'A193:ofrt+obar': 'Burst' } })).json();
  assert.deepEqual(doubles.list.notes, { 'A193:obar+ofrt': 'Burst' }, 'a double note follows the stored order');
  for (const extra of [{ note: 'x'.repeat(4001) }, { notes: { A196: 'x'.repeat(301) } }, { notes: [] }, { notes: { 'bad:A196': 'x' } }, { note: 'a\u0001' }])
    assert.equal((await save(env, 'bob', { ...races, ...extra })).status, 400, JSON.stringify(extra).slice(0, 60));
});
