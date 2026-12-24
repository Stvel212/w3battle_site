import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { tournamentRoute } from '../src/web-tournament.js';
import { ApiError } from '../src/http.js';
import { call, create, fixture, get, now } from './web-tournament-helpers.js';
import { client } from './web-client-helpers.js';

// One picture of 23x9 in the three kinds of WebP: with losses, without, and with an alpha channel.
const KINDS = {
  'VP8 ': 'UklGRjoAAABXRUJQVlA4IC4AAADwAgCdASoXAAkAPtFUpEuoJKOhsAgBABoJZwC06DBsAAD+71Edk70lcGLEAAAA',
  VP8L: 'UklGRh4AAABXRUJQVlA4TBEAAAAvFgACAAfQmYqUqP+BiOh/AAA=',
  VP8X: 'UklGRl4AAABXRUJQVlA4WAoAAAAQAAAAFgAACAAAQUxQSAoAAAABB1DAiAhERP8DVlA4IC4AAADwAgCdASoXAAkAPtFUo0uoJKMhsAgBABoJZQC06C0kAAD+73bFk70uIwuBUcAA',
};
const webp = (kind = 'VP8L') => new Uint8Array(Buffer.from(KINDS[kind], 'base64'));

async function upload(f, user, query = '', body = webp(), type = 'image/webp') {
  const url = new URL('/tournaments/image' + query, 'https://w3battle.net');
  const request = new Request(url, { method: 'POST', headers: { Origin: url.origin, 'Content-Type': type }, body });
  try {
    const r = await tournamentRoute({ request, url, env: f.env, db: f.env.DB, user, now, game: 'survival-chaos' });
    return { status: r.status, body: await r.json() };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { status: error.status, body: { error: error.message } };
  }
}

test('a tournament keeps its own Game Settings picture: the staff and its organizer upload one, anyone reads it', async t => {
  const f = await fixture(t), objects = new Map();
  f.env.REPLAYS = { put: async (k, v) => objects.set(k, v), get: async k => objects.has(k) ? { body: objects.get(k) } : null };
  const { id } = await create(f, { organizer: f.players[0].bt });

  assert.equal((await upload(f, f.players[1], '?tournament=' + id)).status, 403, 'another player may not');
  assert.equal((await upload(f, f.players[1])).status, 403);
  assert.equal((await upload(f, f.mod, '', new Uint8Array(30))).body.error, 'bad_image', 'not a WebP');
  assert.equal((await upload(f, f.mod, '', webp(), 'image/png')).status, 415);

  const mine = await upload(f, f.players[0], '?tournament=' + id);
  assert.equal(mine.status, 200, JSON.stringify(mine.body));
  assert.ok(objects.has(`tournament-images/${mine.body.id}.webp`));

  const before = await get(f, id);
  assert.equal(before.settingsImage, '');
  const saved = await call(f.env, '/tournaments/save', f.players[0], { id, revision: before.revision,
    fields: { title: before.title, seeding: 'order', organizer: before.organizer, settingsImage: mine.body.id } });
  assert.equal(saved.status, 200, JSON.stringify(saved.body));
  assert.equal((await get(f, id)).settingsImage, mine.body.id);

  const url = new URL('/tournaments/image?id=' + mine.body.id, 'https://w3battle.net');
  const read = await tournamentRoute({ request: new Request(url), url, env: f.env, db: f.env.DB, user: null, now, game: 'survival-chaos' });
  assert.equal(read.status, 200);
  assert.equal(read.headers.get('Content-Type'), 'image/webp');

  const bad = await call(f.env, '/tournaments/save', f.mod, { id, revision: saved.body.revision,
    fields: { title: before.title, seeding: 'order', settingsImage: '../secret' } });
  assert.equal(bad.body.error, 'bad_image');
});

test('an uploaded picture has its size in its id, whatever the kind of the file; the ids given before stay good', async t => {
  const f = await fixture(t), objects = new Map();
  f.env.REPLAYS = { put: async (k, v) => objects.set(k, v), get: async k => objects.has(k) ? { body: objects.get(k) } : null };
  for (const kind of Object.keys(KINDS)) {
    const { status, body } = await upload(f, f.mod, '', webp(kind));
    assert.equal(status, 200, kind);
    assert.match(body.id, /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}-23x9$/, kind);
    assert.ok(objects.has(`tournament-images/${body.id}.webp`), kind);
  }
  // A header that tells no size is no picture: the mark of a lossless one, the start code and the width of one with losses.
  const spoilt = (kind, at, ...bytes) => { const b = webp(kind); b.set(bytes, at); return b; };
  for (const body of [spoilt('VP8L', 20, 0), spoilt('VP8 ', 23, 0), spoilt('VP8 ', 26, 0, 0), spoilt('VP8X', 24, 255, 255, 255), spoilt('VP8L', 4, 1), spoilt('VP8L', 12, 65)])
    assert.equal((await upload(f, f.mod, '', body)).body.error, 'bad_image');

  const { id } = await create(f, {}), old = '5d78d66e-bbf1-46d6-89e0-3592908b44e8';
  const save = async settingsImage => (await call(f.env, '/tournaments/save', f.mod,
    { id, revision: (await get(f, id)).revision, fields: { title: 'Winter Cup', seeding: 'order', settingsImage } })).body.error;
  for (const good of [old, old + '-571x774']) {
    assert.equal(await save(good), undefined);
    assert.equal((await get(f, id)).settingsImage, good);
  }
  for (const bad of ['-0x774', '-571x', '-571x774x1', '-571x774/..']) assert.equal(await save(old + bad), 'bad_image', bad);
});

test('the page holds the place of the Game Settings picture before it is there', async () => {
  const c = await client(), img = c.get('tourSettingsImg'), id = '5d78d66e-bbf1-46d6-89e0-3592908b44e8';
  const place = html => /^<img src="([^"]*)" width="(\d+)" height="(\d+)"( class="tsfit")? alt="[^"]+" loading="lazy">$/.exec(html).slice(1);
  assert.deepEqual(place(img(id + '-571x774', 'loading="lazy"')), ['/tournaments/image?id=' + id + '-571x774', '571', '774', undefined]);
  // The standard one: the size written in the page's code is that of the file.
  const [src, width, height, fit] = place(img('', 'loading="lazy"'));
  const file = fs.readFileSync(new URL('../public' + src, import.meta.url));
  assert.deepEqual([file.readUInt16LE(26), file.readUInt16LE(28), fit], [Number(width), Number(height), undefined]);
  // One uploaded before the size was in the id: the style keeps the same place for it as the page's code.
  const [, ...old] = place(img(id, 'loading="lazy"')), style = fs.readFileSync(new URL('../web/styles/integration.css', import.meta.url), 'utf8');
  assert.deepEqual(old, ['571', '774', ' class="tsfit"']);
  assert.match(style, /img\.tsfit \{ aspect-ratio: 571\/774; object-fit: contain;/);
});
