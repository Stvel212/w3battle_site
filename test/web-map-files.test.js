import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { PART } from '../src/web-map-files.js';
import { fixture, webRequest } from './web-auth-helpers.js';

async function call(env, path, options = {}) {
  let request = webRequest(path, options);
  if (options.bytes) request = new Request(request, { method: 'POST', body: options.bytes });
  try {
    return await webRoute(request, env, env.DB, new URL(request.url));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status);
  }
}
const post = async (env, path, body, user = 'admin') => (await call(env, path, { method: 'POST', user, body })).json();

// R2 as the Worker sees it: objects, multipart uploads, ranges.
function r2() {
  const objects = new Map(), uploads = new Map();
  let n = 0;
  return { objects, uploads,
    async createMultipartUpload(key) {
      const id = 'u' + ++n;
      uploads.set(id, new Map());
      return { key, uploadId: id };
    },
    resumeMultipartUpload(key, id) {
      const parts = uploads.get(id);
      return {
        async uploadPart(k, bytes) { parts.set(k, new Uint8Array(bytes)); return { partNumber: k, etag: 'e' + k }; },
        async complete(list) {
          const all = list.map(p => parts.get(p.partNumber)), out = new Uint8Array(all.reduce((s, a) => s + a.length, 0));
          let o = 0;
          for (const a of all) out.set(a, o), o += a.length;
          objects.set(key, out), uploads.delete(id);
          return { size: out.length };
        },
        async abort() { uploads.delete(id); } };
    },
    async get(key, { range } = {}) {
      const b = objects.get(key);
      if (!b) return null;
      const m = /bytes=(\d+)-(\d*)/.exec(range?.get?.('Range') || '');
      const offset = m ? +m[1] : 0, length = (m && m[2] ? +m[2] + 1 : b.length) - offset;
      return { body: b.slice(offset, offset + length), range: m ? { offset, length } : undefined, httpEtag: '"x"' };
    },
    async head(key) { return objects.has(key) ? { httpEtag: '"x"' } : null; },
    async delete(keys) { for (const k of [].concat(keys)) objects.delete(k); } };
}

async function upload(env, id, platform, bytes, name = 'SurvivalChaos.w3x') {
  const start = await post(env, '/map/upload/start', { id, platform, name, size: bytes.length });
  const parts = [];
  for (let n = 1; n <= start.parts; n++)
    parts.push(await (await call(env, `/map/upload/part?upload=${start.upload}&n=${n}`, { method: 'POST', user: 'admin', bytes: bytes.slice((n - 1) * PART, n * PART) })).json());
  return post(env, '/map/upload/done', { upload: start.upload, parts });
}

test('admins upload the map in parts per platform; everyone downloads published versions', async t => {
  const env = await fixture(t);
  env.REPLAYS = r2();
  const log = { version: '1.60', released: Date.UTC(2026, 10, 1), sections: { fixes: '* x' }, published: false };
  const { changelog } = await post(env, '/map/save', log);
  const bytes = new Uint8Array(PART + 7).map((_, i) => i % 251);

  assert.equal((await call(env, '/map/upload/start', { method: 'POST', user: 'moderator', body: { id: changelog.id, platform: 'w3c', name: 'a.w3x', size: 9 } })).status, 403);
  assert.equal((await post(env, '/map/upload/start', { id: changelog.id, platform: 'xbox', name: 'a.w3x', size: 9 })).error, 'bad_platform');
  assert.equal((await post(env, '/map/upload/start', { id: changelog.id, platform: 'w3c', name: 'a.exe', size: 9 })).error, 'bad_map_name');
  assert.equal((await post(env, '/map/upload/start', { id: changelog.id, platform: 'w3c', name: 'a.w3x', size: 2e9 })).error, 'map_too_large');
  // A part of the wrong size is refused.
  const s = await post(env, '/map/upload/start', { id: changelog.id, platform: 'w3c', name: 'a.w3x', size: bytes.length });
  assert.equal(s.parts, 2);
  assert.equal((await call(env, `/map/upload/part?upload=${s.upload}&n=1`, { method: 'POST', user: 'admin', bytes: bytes.slice(0, 100) })).status, 400);
  assert.equal((await post(env, '/map/upload/abort', { upload: s.upload })).ok, true);

  const done = await upload(env, changelog.id, 'w3c', bytes);
  assert.deepEqual([done.file.name, done.file.size], ['SurvivalChaos.w3x', bytes.length]);
  await upload(env, changelog.id, 'bnet', bytes.slice(0, 50), 'SurvivalChaos (BNet).w3x');
  await upload(env, changelog.id, 'bot', bytes.slice(0, 40), 'SurvivalChaos (Bot).w3x');

  // A draft's files: admins only.
  assert.equal((await call(env, done.file.url)).status, 404);
  assert.equal((await call(env, done.file.url, { user: 'admin' })).status, 200);
  assert.deepEqual(Object.keys((await (await call(env, '/map/changelogs', { user: 'admin' })).json()).changelogs[0].files).sort(), ['bnet', 'bot', 'w3c']);

  await post(env, '/map/save', { ...log, id: changelog.id, published: true });
  const file = await call(env, done.file.url);
  assert.equal(file.status, 200);
  assert.match(file.headers.get('Content-Disposition'), /attachment; filename="SurvivalChaos\.w3x"/);
  assert.deepEqual(new Uint8Array(await file.arrayBuffer()), bytes);
  const part = await call(env, done.file.url, { headers: { Range: 'bytes=10-19' } });
  assert.deepEqual([part.status, part.headers.get('Content-Range'), (await part.arrayBuffer()).byteLength], [206, `bytes 10-19/${bytes.length}`, 10]);
  const listed = (await (await call(env, '/map/changelogs')).json()).changelogs[0].files;
  assert.deepEqual([listed.w3c.downloads, listed.bnet.name], [2, 'SurvivalChaos (BNet).w3x']);

  // The Discord messages link the files.
  const { messages } = await post(env, '/map/discord/preview', { ...log, id: changelog.id, lang: 'en' });
  assert.match(messages[0].content, /📥 \*\*Download the map \(W3Champions\):\*\* <https:\/\/[^/]+\/map\/file\/\d+\/SurvivalChaos\.w3x>\n📥 \*\*Download the map \(Battle\.net\):\*\*.*\n📥 \*\*Download the map \(Bot \(Deadnoobs\)\):\*\* <https:\/\/[^/]+\/map\/file\/\d+\/SurvivalChaos%20\(Bot\)\.w3x>/);

  // Uploaded again, a platform's file replaces the one before.
  const again = await upload(env, changelog.id, 'w3c', bytes.slice(0, 9));
  assert.equal((await call(env, done.file.url)).status, 404);
  assert.equal((await call(env, again.file.url)).status, 200);
  assert.equal(env.REPLAYS.objects.size, 3);

  assert.equal((await post(env, '/map/file/delete', { id: changelog.id, platform: 'bnet' })).ok, true);
  assert.equal(env.REPLAYS.objects.size, 2);
  await post(env, '/map/delete', { id: changelog.id });
  assert.equal(env.REPLAYS.objects.size, 0);
});
