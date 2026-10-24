import test from 'node:test';
import assert from 'node:assert/strict';
import { forumEnvironment, NOW, call, ok, create, context } from './web-forum-fixture.js';
import { recentForumPosts, setForumSections } from '../src/web-forum.js';

test('every forum mutation requires a current account and same-origin POST even without the router', async t => {
  const e = await forumEnvironment(t), x = await create(e);
  const writes = [
    ['new', { sec: 'talk', title: 'Another topic', text: 'A new post' }],
    ['reply', { topic: x.topic, text: 'A reply' }], ['edit', { post: x.post, text: 'Changed post' }],
    ['delete', { post: x.post }], ['mod', { topic: x.topic, action: 'pin' }],
  ];
  for (const [path, body] of writes) {
    for (const user of [null, 'missing']) {
      const r = await call(e, path, body, { user });
      assert.deepEqual(r, { status: 401, body: { error: 'not_signed_in' } });
    }
    for (const origin of [null, 'https://other.example']) assert.equal((await call(e, path, body, { origin })).body.error, 'bad_origin');
    assert.equal((await call(e, path, body, { headers: { 'Sec-Fetch-Site': 'cross-site' } })).body.error, 'bad_origin');
    assert.equal((await call(e, path, body, { method: 'PUT' })).status, 405);
  }
  assert.deepEqual((await ok(e, 'index')).stats, { topics: 1, posts: 1, authors: 1, members: 6 });
});

test('staff roles come from durable identity and owner configuration, never request or stale session claims', async t => {
  const e = await forumEnvironment(t), x = await create(e);
  for (const role of ['moderator', 'admin', 'owner', 'toString']) {
    const r = await call(e, 'mod', { topic: x.topic, action: 'pin', role, admin: true },
      { user: { id: '1', role, bt: 'Owner#1234' } });
    assert.equal(r.status, 403);
  }
  for (const user of ['3', '4', '9000']) {
    await ok(e, 'mod', { topic: x.topic, action: 'pin' }, { user });
    assert.equal((await ok(e, 'index', undefined, { user })).me.admin, true);
  }
  e.WEB_OWNER_BNET_IDS = '';
  assert.equal((await call(e, 'mod', { topic: x.topic, action: 'pin' }, { user: { id: '9000', role: 'owner' } })).status, 403);
  e.db.prepare('UPDATE web_users SET role=NULL WHERE id=?').run('3');
  assert.equal((await call(e, 'mod', { topic: x.topic, action: 'pin' }, { user: { id: '3', role: 'moderator' } })).status, 403);
  await assert.rejects(recentForumPosts(context(e, '/admin/posts', undefined)), /forbidden/);
});

test('read-only sections limit creation; locks limit replies with staff overrides', async t => {
  const e = await forumEnvironment(t);
  assert.equal((await call(e, 'new', { sec: 'news', title: 'Announcement', text: 'Body text' })).body.error, 'read_only');
  const x = await create(e, { sec: 'news' }, { user: '3' });
  const r = await ok(e, 'reply', { topic: x.topic, text: 'Public discussion' });
  await ok(e, 'mod', { topic: x.topic, action: 'lock' }, { user: '3' });
  assert.equal((await call(e, 'reply', { topic: x.topic, text: 'Blocked reply' }, { user: '2' })).body.error, 'locked');
  await ok(e, 'reply', { topic: x.topic, text: 'Moderator reply' }, { user: '3' });
  // The contributor UI keeps edit/delete available to existing authors on locked topics.
  await ok(e, 'edit', { post: r.post, text: 'Updated previous reply' });
  await ok(e, 'delete', { post: r.post });
  await ok(e, 'mod', { topic: x.topic, action: 'unlock' }, { user: '3' });
  await ok(e, 'reply', { topic: x.topic, text: 'Unlocked reply' }, { user: '2' });
});

test('ownership uses the stable account id and edits expire exactly at the 24-hour boundary', async t => {
  const e = await forumEnvironment(t), x = await create(e);
  const r = await ok(e, 'reply', { topic: x.topic, text: 'Owned reply' });
  for (const action of ['edit', 'delete']) assert.equal((await call(e, action, { post: r.post, text: 'Unauthorized' }, { user: '2' })).status, 403);
  assert.equal((await call(e, 'delete', { post: x.post })).status, 403);
  e.db.prepare('UPDATE web_users SET battletag=? WHERE id=?').run('Renamed#1234', '1');
  await ok(e, 'edit', { post: r.post, text: 'Still mine' }, { now: NOW + 86400000 - 1 });
  for (const action of ['edit', 'delete']) assert.equal((await call(e, action, { post: r.post, text: 'Too late' }, { now: NOW + 86400000 })).status, 403);
  await ok(e, 'edit', { post: r.post, text: 'Staff correction' }, { user: '3', now: NOW + 86400000 });
  await ok(e, 'delete', { post: r.post }, { user: '3', now: NOW + 86400000 });
  assert.deepEqual(e.db.prepare('SELECT actor_id,target,action FROM web_audit ORDER BY id').all().map(r => ({ ...r })), [
    { actor_id: '3', target: 'Renamed#1234', action: 'forum.edit' }, { actor_id: '3', target: 'Renamed#1234', action: 'forum.delpost' },
  ]);
});

test('muted members and staff cannot create, reply, edit, delete, moderate, or change sections', async t => {
  const e = await forumEnvironment(t), x = await create(e);
  const r = await ok(e, 'reply', { topic: x.topic, text: 'Reply before mute' });
  e.db.prepare('UPDATE web_users SET mute_until=?').run(NOW + 10000);
  for (const user of ['1', '3', '4', '9000']) {
    for (const [path, body] of [['new', { sec: 'talk', title: 'Muted topic', text: 'Muted text' }],
      ['reply', { topic: x.topic, text: 'Muted reply' }], ['edit', { post: r.post, text: 'Muted edit' }],
      ['delete', { post: r.post }], ['mod', { topic: x.topic, action: 'pin' }]]) {
      assert.equal((await call(e, path, body, { user })).body.error, 'muted');
    }
  }
  await assert.rejects(setForumSections(context(e, '/admin/sections', {}, { user: '4' }), []), /muted/);
  assert.equal((await call(e, `topic?id=${x.topic}`)).status, 200);
  await ok(e, 'reply', { topic: x.topic, text: 'Mute expired' }, { now: NOW + 10000 });
});

test('cooldowns persist across deletion and are independent by action and game', async t => {
  const e = await forumEnvironment(t), x = await create(e);
  assert.equal((await call(e, 'new', { sec: 'talk', title: 'Too soon', text: 'Body text' })).body.error, 'too_fast');
  const r = await ok(e, 'reply', { topic: x.topic, text: 'First reply' });
  await ok(e, 'delete', { post: r.post });
  assert.equal((await call(e, 'reply', { topic: x.topic, text: 'Second reply' }, { now: NOW + 9999 })).body.error, 'too_fast');
  await ok(e, 'reply', { topic: x.topic, text: 'Second reply' }, { now: NOW + 10000 });
  await create(e, {}, { game: 'global' });
  await ok(e, 'mod', { topic: x.topic, action: 'delete' }, { user: '3' });
  assert.equal((await call(e, 'new', { sec: 'talk', title: 'Too soon', text: 'Body text' }, { now: NOW + 59999 })).status, 429);
  await create(e, {}, { now: NOW + 60000 });
});

test('missing and malformed mutation records return public error codes and never create phantom data', async t => {
  const e = await forumEnvironment(t), x = await create(e);
  for (const id of [99999, 'nope', null, {}, 1.5, -1]) {
    for (const [path, body] of [['reply', { topic: id, text: 'Reply body' }], ['edit', { post: id, text: 'Edit body' }],
      ['delete', { post: id }], ['mod', { topic: id, action: 'pin' }]]) {
      assert.deepEqual(await call(e, path, body, { user: '3' }), { status: 404, body: { error: 'not_found' } });
    }
  }
  assert.equal((await call(e, 'mod', { topic: x.topic, action: 'move', sec: 'missing' }, { user: '3' })).body.error, 'bad_section');
  assert.equal((await call(e, 'mod', { topic: x.topic, action: 'inject' }, { user: '3' })).body.error, 'bad_action');
  assert.equal((await call(e, 'react', { post: x.post, reaction: 'like' })).status, 404);
  assert.equal(e.db.prepare('SELECT COUNT(*) AS n FROM web_audit').get().n, 0);
});
