import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import { digest } from '../src/http.js';
import { forumEnvironment } from './web-forum-fixture.js';

test('forum contracts work through the Worker, verified sessions and fresh request contexts', async t => {
  // Before the first season, whose check on a request needs tables the forum's database leaves out.
  t.mock.timers.enable({ apis: ['Date'], now: Date.UTC(2026, 10, 28, 12) });
  const env = await forumEnvironment(t);
  const token = 'forum-integration-session'.padEnd(43, '_');
  env.db.prepare('INSERT INTO web_sessions(token_hash,user_id,expires_at) VALUES(?,?,?)')
    .run(await digest(token), '1', Date.now() + 60000);
  const send = async (path, body, signedIn = true) => worker.fetch(new Request('https://w3battle.net' + path, {
    method: body ? 'POST' : 'GET', headers: { ...(signedIn ? { Cookie: '__Host-w3l_session=' + token } : {}),
      ...(body ? { 'Content-Type': 'application/json', Origin: 'https://w3battle.net' } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  }), { ...env });
  let response = await send('/forum/new', { sec: 'talk', title: 'Worker topic', text: '<script>raw text</script>' });
  assert.equal(response.status, 200);
  const created = await response.json();
  response = await send('/forum/topic?id=' + created.topic, undefined, false);
  assert.equal(response.status, 200);
  const topic = await response.json();
  assert.equal(topic.me, null);
  assert.equal(topic.posts[0].text, '<script>raw text</script>');
  assert.equal(topic.topic.first, created.post);
  response = await send('/forum/reply', { topic: created.topic, text: 'Second post' });
  assert.equal(response.status, 200);
  const reply = await response.json();
  response = await send('/forum/topic?id=' + created.topic + '&post=' + reply.post);
  assert.equal((await response.json()).total, 2);
  response = await send('/forum/delete', { post: reply.post }, false);
  assert.equal(response.status, 401); assert.deepEqual(await response.json(), { error: 'not_signed_in' });
  response = await send('/forum/delete', { post: reply.post });
  assert.equal(response.status, 200); assert.deepEqual(await response.json(), { ok: true, topicDeleted: false, sec: 'talk' });
  response = await send('/forum/topic?id=' + created.topic + '&game=global');
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: 'not_found' });
});
