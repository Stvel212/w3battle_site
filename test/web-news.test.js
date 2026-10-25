import test from 'node:test';
import assert from 'node:assert/strict';
import { call, fixture } from './web-auth-helpers.js';

test('admins and the owner post site updates that everyone reads; others cannot', async t => {
  const env = await fixture(t), now = Date.now();
  const seeded = (await (await call(env, '/chat/news')).json()).news;
  assert.equal(seeded.length, 1, 'the deploy posts the first update from the site itself');
  assert.equal(seeded[0].by, null);
  assert.match(seeded[0].title, /Обновление сайта/);
  env.db.prepare('DELETE FROM web_news').run();
  for (const user of [undefined, 'alice', 'moderator'])
    assert.equal((await call(env, '/chat/news', { method: 'POST', user, body: { title: 'x', body: 'y' } })).status, user ? 403 : 401);
  for (const body of [{ title: '' }, { title: 'x'.repeat(121) }, { title: 'ok', body: 'b'.repeat(4001) }, { title: 'a\u0001b' }, { title: 5 }])
    assert.equal((await call(env, '/chat/news', { method: 'POST', user: 'admin', body })).status, 400, JSON.stringify(body));
  assert.equal((await call(env, '/chat/news', { method: 'POST', user: 'admin', now, body: { title: 'Смайлы в чате', body: 'Строка 1\r\nСтрока 2' } })).status, 200);
  const posted = await (await call(env, '/chat/news', { method: 'POST', user: 'owner', now: now + 1, body: { title: 'Адреса без #' } })).json();
  assert.deepEqual(posted.news.map(n => [n.title, n.body, n.by]), [['Адреса без #', '', 'owner#1234'], ['Смайлы в чате', 'Строка 1\nСтрока 2', 'admin#1234']]);
  const id = posted.news[1].id;
  assert.equal((await call(env, '/chat/news/delete', { method: 'POST', user: 'moderator', body: { id } })).status, 403);
  assert.equal((await call(env, '/chat/news/delete', { method: 'POST', user: 'owner', body: { id } })).status, 200);
  assert.deepEqual((await (await call(env, '/chat/news')).json()).news.map(n => n.title), ['Адреса без #']);
  assert.equal((await call(env, '/chat/news/delete', { method: 'POST', user: 'owner', body: { id } })).status, 409);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='news.delete'").get().n, 1);
});
