import test from 'node:test';
import assert from 'node:assert/strict';
import { call, fixture, origin, sessionCookie } from './web-auth-helpers.js';
import { ApiError, json } from '../src/http.js';
import { chatRoute } from '../src/web-chat.js';
import { getWebUser } from '../src/web-auth.js';
import { imageInfo, MAX_IMAGE_BYTES } from '../src/web-chat-media.js';

const png = (w = 64, h = 32) => {
  const b = new Uint8Array(40);
  b.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52]);
  new DataView(b.buffer).setUint32(16, w); new DataView(b.buffer).setUint32(20, h);
  return b;
};
const gif = new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 10, 0, 20, 0, 0, 0]);
const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 4, 0, 0, 0xff, 0xc0, 0, 11, 8, 0, 48, 0, 96, 3, 0, 0]);
const webp = (() => {
  const b = new Uint8Array(32);
  b.set([...'RIFF'].map(c => c.charCodeAt(0)), 0); b.set([...'WEBPVP8X'].map(c => c.charCodeAt(0)), 8);
  b.set([99, 0, 0, 49, 0, 0], 24);
  return b;
})();

function bucket() {
  const objects = new Map();
  return { objects,
    put: async (key, body, options) => { objects.set(key, { body: new Uint8Array(body), type: options.httpMetadata.contentType }); },
    get: async key => objects.has(key) ? { body: objects.get(key).body } : null,
    delete: async key => { objects.delete(key); } };
}

async function raw(env, path, { user, body, type, method = 'POST', now } = {}) {
  const headers = new Headers({ Origin: origin });
  if (user) headers.set('Cookie', sessionCookie(user));
  if (type) headers.set('Content-Type', type);
  const request = new Request(new URL(path, origin), { method, headers, ...(body ? { body } : {}) });
  try {
    return await chatRoute({ request, env, db: env.DB, url: new URL(request.url), now: now ?? Date.now(),
      user: await getWebUser(request, env, env.DB) });
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status);
  }
}

test('image headers give the real type and size, and anything else is refused', () => {
  assert.deepEqual(imageInfo(png(640, 480)), { type: 'image/png', width: 640, height: 480 });
  assert.deepEqual(imageInfo(gif), { type: 'image/gif', width: 10, height: 20 });
  assert.deepEqual(imageInfo(jpeg), { type: 'image/jpeg', width: 96, height: 48 });
  assert.deepEqual(imageInfo(webp), { type: 'image/webp', width: 100, height: 50 });
  for (const bad of ['<svg xmlns="http://www.w3.org/2000/svg"/>', '<html><script>x</script>', 'GIF8', ''])
    assert.equal(imageInfo(new TextEncoder().encode(bad)), null);
});

test('photos upload only with the bucket, are checked, and attach once to their owner\'s message', async t => {
  const env = await fixture(t);
  assert.equal((await raw(env, '/chat/upload', { user: 'alice', body: png(), type: 'image/png' })).status, 404);
  env.CHAT_MEDIA = bucket();
  assert.deepEqual((await (await call(env, '/chat/messages')).json()).features, { images: true, gifs: false });
  assert.equal((await raw(env, '/chat/upload', { body: png(), type: 'image/png' })).status, 401);
  assert.equal((await raw(env, '/chat/upload', { user: 'alice', body: png(), type: 'image/svg+xml' })).status, 415);
  assert.equal((await raw(env, '/chat/upload', { user: 'alice', body: gif, type: 'image/png' })).status, 415);
  assert.equal((await raw(env, '/chat/upload', { user: 'alice', body: new Uint8Array(MAX_IMAGE_BYTES + 1), type: 'image/png' })).status, 413);
  assert.equal((await raw(env, '/chat/upload', { user: 'alice', body: png(9000, 10), type: 'image/png' })).status, 400);
  assert.equal(env.CHAT_MEDIA.objects.size, 0);

  const uploaded = await (await raw(env, '/chat/upload', { user: 'alice', body: png(64, 32), type: 'image/png' })).json();
  assert.match(uploaded.key, /^chat\/[0-9a-f]{32}\.png$/);
  assert.equal((await raw(env, '/chat/media/' + uploaded.key, { method: 'GET' })).status, 404, 'not public before it is sent');
  assert.equal((await call(env, '/chat/send', { method: 'POST', user: 'bob', body: { media: { image: uploaded.key } } })).status, 400);
  assert.equal((await call(env, '/chat/send', { method: 'POST', user: 'alice', body: { text: '' } })).status, 400);

  const sent = await (await call(env, '/chat/send', { method: 'POST', user: 'alice', body: { media: { image: uploaded.key } } })).json();
  assert.deepEqual(sent.message.media, { t: 'img', k: uploaded.key, w: 64, h: 32 });
  assert.equal(sent.message.text, '');
  assert.equal((await call(env, '/chat/send', { method: 'POST', user: 'alice', now: Date.now() + 5000,
    body: { text: 'again', media: { image: uploaded.key } } })).status, 400, 'an upload attaches once');
  const listed = (await (await call(env, '/chat/messages')).json()).messages;
  assert.deepEqual(listed.map(m => m.media), [sent.message.media]);

  const served = await raw(env, '/chat/media/' + uploaded.key, { method: 'GET' });
  assert.equal(served.status, 200);
  assert.equal(served.headers.get('Content-Type'), 'image/png');
  assert.equal(served.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.match(served.headers.get('Content-Security-Policy'), /sandbox/);
  assert.equal((await raw(env, '/chat/media/chat/../secret', { method: 'GET' })).status, 404);

  assert.equal((await call(env, '/chat/delete', { method: 'POST', user: 'moderator', body: { id: sent.message.id } })).status, 200);
  assert.equal((await raw(env, '/chat/media/' + uploaded.key, { method: 'GET' })).status, 404);
  assert.equal(env.CHAT_MEDIA.objects.size, 0, 'deleting the message deletes the photo');
});

test('uploads are rate limited per player', async t => {
  const env = await fixture(t);
  env.CHAT_MEDIA = bucket();
  for (let i = 0; i < 12; i++)
    assert.equal((await raw(env, '/chat/upload', { user: 'alice', body: jpeg, type: 'image/jpeg' })).status, 200);
  assert.equal((await raw(env, '/chat/upload', { user: 'alice', body: webp, type: 'image/webp' })).status, 429);
  assert.equal((await raw(env, '/chat/upload', { user: 'bob', body: webp, type: 'image/webp' })).status, 200);
});

test('GIFs need the GIPHY key, keep the key on the server and are verified before posting', async t => {
  const env = await fixture(t);
  assert.equal((await call(env, '/chat/gifs?q=gg', { user: 'alice' })).status, 404);
  env.GIPHY_API_KEY = 'giphy-test-key';
  const urls = [];
  const item = (id, rating = 'g') => ({ id, rating, images: { fixed_width: { width: '200', height: '150' } } });
  t.mock.method(globalThis, 'fetch', async url => {
    urls.push(String(url));
    const u = new URL(url);
    if (u.pathname === '/v1/gifs/search') return Response.json({ data: [item('abcDEF123'), { id: '../x' }] });
    if (u.pathname === '/v1/gifs/abcDEF123') return Response.json({ data: item('abcDEF123') });
    return new Response('{}', { status: 404 });
  });
  assert.equal((await call(env, '/chat/gifs?q=gg')).status, 401);
  const found = await (await call(env, '/chat/gifs?q=gg&lang=ru', { user: 'alice' })).json();
  assert.deepEqual(found, { gifs: [{ id: 'abcDEF123', width: 200, height: 150 }] });
  assert.match(urls[0], /rating=pg-13/);
  assert.doesNotMatch(JSON.stringify(found), /giphy-test-key/);
  const sent = await (await call(env, '/chat/send', { method: 'POST', user: 'alice', body: { media: { gif: 'abcDEF123' } } })).json();
  assert.deepEqual(sent.message.media, { t: 'gif', id: 'abcDEF123', w: 200, h: 150 });
  for (const media of [{ gif: 'missing123' }, { gif: '<img>' }, { gif: 'abcDEF123', image: 'chat/x.png' }, 'abc', []])
    assert.equal((await call(env, '/chat/send', { method: 'POST', user: 'bob', body: { text: 'x', media } })).status, 400);
});

test('any staff member gives any account a name colour, effect and tags; players cannot', async t => {
  const env = await fixture(t);
  const style = (user, body) => call(env, '/chat/style', { method: 'POST', user, body });
  assert.equal((await style('alice', { battletag: 'alice#1234', effect: 'rainbow' })).status, 403);
  assert.equal((await style('moderator', { battletag: 'nobody#1234', effect: 'fire' })).status, 404);
  for (const bad of [{ color: 'red' }, { effect: 'blink' }, { tags: ['king'] }, { tags: 'streamer' },
    { label: 'x'.repeat(17) }, { label: '<b>' }, { label: 5 }])
    assert.equal((await style('moderator', { battletag: 'alice#1234', ...bad })).status, 400, JSON.stringify(bad));
  assert.equal((await style('moderator', { battletag: 'alice#1234', color: '#33CCFF', effect: 'glow',
    tags: ['vip', 'streamer', 'streamer'], label: ' Легенда ' })).status, 200);
  assert.equal((await style('moderator', { battletag: 'admin#1234', effect: 'fire', tags: ['caster'] })).status, 200);
  assert.equal((await style('moderator', { battletag: 'owner#1234', effect: 'gold' })).status, 200);
  assert.equal((await style('admin', { battletag: 'moderator#1234', tags: ['helper'] })).status, 200);
  const { styles } = await (await call(env, '/chat/messages')).json();
  assert.deepEqual(styles, { 'alice#1234': { c: '#33ccff', fx: 'glow', tags: ['streamer', 'vip'], label: 'Легенда' },
    'admin#1234': { fx: 'fire', tags: ['caster'] }, 'owner#1234': { fx: 'gold' }, 'moderator#1234': { tags: ['helper'] } });
  assert.equal((await style('moderator', { battletag: 'alice#1234', color: null, effect: null, tags: [], label: '' })).status, 200);
  assert.equal((await (await call(env, '/chat/messages')).json()).styles['alice#1234'], undefined);
  const actions = env.db.prepare("SELECT action FROM web_audit WHERE action LIKE 'name.%' ORDER BY rowid").all().map(r => r.action);
  assert.deepEqual(actions, ['name.style', 'name.style', 'name.style', 'name.style', 'name.clear']);
});

test('staff read any account\'s current decoration before editing it', async t => {
  const env = await fixture(t);
  await call(env, '/chat/style', { method: 'POST', user: 'admin', body: { battletag: 'bob#1234', effect: 'ice', tags: ['tester'] } });
  assert.equal((await call(env, '/chat/style?battletag=bob%231234', { user: 'alice' })).status, 403);
  assert.deepEqual(await (await call(env, '/chat/style?battletag=bob%231234', { user: 'moderator' })).json(),
    { battletag: 'bob#1234', style: { fx: 'ice', tags: ['tester'] } });
  assert.deepEqual((await (await call(env, '/chat/style?battletag=alice%231234', { user: 'moderator' })).json()).style, {});
});
