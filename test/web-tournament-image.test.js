import test from 'node:test';
import assert from 'node:assert/strict';
import { tournamentRoute } from '../src/web-tournament.js';
import { ApiError } from '../src/http.js';
import { call, create, fixture, get, now } from './web-tournament-helpers.js';

// A minimal valid WebP: RIFF, its size and a VP8L chunk.
const webp = () => {
  const b = new Uint8Array(30);
  b.set([...'RIFF'].map(c => c.charCodeAt(0)), 0);
  new DataView(b.buffer).setUint32(4, b.length - 8, true);
  b.set([...'WEBPVP8L'].map(c => c.charCodeAt(0)), 8);
  return b;
};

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
