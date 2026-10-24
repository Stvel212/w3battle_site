import test from 'node:test';
import assert from 'node:assert/strict';
import { forumEnvironment, NOW, call, ok, create, context, raceBatches, beforeNextBatch } from './web-forum-fixture.js';
import { setForumSections, getForumSections } from '../src/web-forum.js';

test('concurrent topic creation atomically allocates unique topic/post ids and enforces one cooldown', async t => {
  const e = await forumEnvironment(t);
  raceBatches(e);
  const r = await Promise.all([1, 2].map(i => call(e, 'new', { sec: 'talk', title: 'Topic ' + i, text: 'First post ' + i })));
  assert.deepEqual(r.map(x => x.status).sort(), [200, 429]);
  assert.deepEqual((await ok(e, 'index')).stats, { topics: 1, posts: 1, authors: 1, members: 6 });
  raceBatches(e, 8);
  const staff = await Promise.all(Array.from({ length: 8 }, (_, i) => create(e, { title: 'Staff topic ' + i }, { user: '3' })));
  assert.equal(new Set(staff.map(x => x.topic)).size, 8);
  assert.equal(new Set(staff.map(x => x.post)).size, 8);
  for (const x of staff) assert.equal((await ok(e, `topic?id=${x.topic}`)).topic.first, x.post);
  assert.equal(e.db.prepare('SELECT COUNT(*) AS n FROM web_forum_topics t WHERE NOT EXISTS(SELECT 1 FROM web_forum_posts p WHERE p.topic_id=t.id)').get().n, 0);
});

test('concurrent replies have no lost posts, correct counters and a durable cooldown', async t => {
  const e = await forumEnvironment(t), x = await create(e);
  raceBatches(e);
  const sameUser = await Promise.all([1, 2].map(i => call(e, 'reply', { topic: x.topic, text: 'Same account ' + i }, { user: '2' })));
  assert.deepEqual(sameUser.map(x => x.status).sort(), [200, 429]);
  raceBatches(e, 24);
  const replies = await Promise.all(Array.from({ length: 24 }, (_, i) => ok(e, 'reply', { topic: x.topic, text: 'Parallel ' + i }, { user: '3' })));
  assert.equal(new Set(replies.map(x => x.post)).size, 24);
  const d = await ok(e, `topic?id=${x.topic}&page=2`);
  assert.equal(d.total, 26); assert.equal(d.topic.replies, 25);
  assert.equal(d.authors['mod#1234'].posts, 24);
  assert.equal((await ok(e, 'index')).stats.posts, 26);
});

test('overlapping edits use revisions so text and first-post title cannot be mixed or overwritten', async t => {
  const e = await forumEnvironment(t), x = await create(e);
  raceBatches(e);
  const r = await Promise.all(['one', 'two'].map(n => call(e, 'edit', { post: x.post, title: 'Title ' + n, text: 'Body ' + n })));
  assert.deepEqual(r.map(x => x.status).sort(), [200, 409]);
  const d = await ok(e, `topic?id=${x.topic}`), winner = r[0].status === 200 ? 'one' : 'two';
  assert.equal(d.topic.title, 'Title ' + winner); assert.equal(d.posts[0].text, 'Body ' + winner);
  assert.equal(e.db.prepare('SELECT revision FROM web_forum_posts WHERE id=?').get(x.post).revision, 1);
});

test('overlapping moderation detects stale topics and only audits successful changes', async t => {
  const e = await forumEnvironment(t), x = await create(e);
  raceBatches(e);
  const r = await Promise.all(['pin', 'lock'].map(action => call(e, 'mod', { topic: x.topic, action }, { user: '3' })));
  assert.deepEqual(r.map(x => x.status).sort(), [200, 409]);
  assert.equal(e.db.prepare('SELECT COUNT(*) AS n FROM web_audit').get().n, 1);
  await ok(e, 'mod', { topic: x.topic, action: r[0].status === 200 ? 'lock' : 'pin' }, { user: '3' });
  const d = await ok(e, `topic?id=${x.topic}`);
  assert.equal(d.topic.pinned, true); assert.equal(d.topic.locked, true);
});

test('edit/delete and duplicate delete races return a missing record or conflict without false success', async t => {
  const e = await forumEnvironment(t), x = await create(e);
  let p = await ok(e, 'reply', { topic: x.topic, text: 'Race target' });
  raceBatches(e);
  const r = await Promise.all([call(e, 'edit', { post: p.post, text: 'New value' }), call(e, 'delete', { post: p.post })]);
  assert.equal(r.filter(x => x.status === 200).length, 1);
  assert.ok(r.some(x => [404, 409].includes(x.status)));
  p = await ok(e, 'reply', { topic: x.topic, text: 'Delete target' }, { now: NOW + 10000 });
  raceBatches(e);
  const deletions = await Promise.all([call(e, 'delete', { post: p.post }), call(e, 'delete', { post: p.post })]);
  assert.deepEqual(deletions.map(x => x.status).sort(), [200, 404]);
});

test('a concurrent lock, topic deletion, or account mute is checked inside the reply statement', async t => {
  for (const change of ['lock', 'delete', 'mute']) {
    const e = await forumEnvironment(t), x = await create(e);
    beforeNextBatch(e, async () => {
      if (change === 'mute') e.db.prepare('UPDATE web_users SET mute_until=? WHERE id=?').run(NOW + 10000, '2');
      else await ok(e, 'mod', { topic: x.topic, action: change }, { user: '3' });
    });
    const r = await call(e, 'reply', { topic: x.topic, text: 'In-flight reply' }, { user: '2' });
    assert.equal(r.body.error, change === 'lock' ? 'locked' : change === 'delete' ? 'not_found' : 'muted');
    assert.equal(e.db.prepare('SELECT COUNT(*) AS n FROM web_forum_posts WHERE user_id=?').get('2').n, 0);
    assert.equal(e.db.prepare('SELECT COUNT(*) AS n FROM web_forum_cooldowns WHERE user_id=?').get('2').n, 0);
  }
});

test('in-flight edits, deletes and moderation cannot use revoked staff or muted author snapshots', async t => {
  for (const action of ['edit', 'delete', 'mod']) {
    const e = await forumEnvironment(t), x = await create(e);
    beforeNextBatch(e, async () => { e.db.prepare('UPDATE web_users SET role=NULL WHERE id=?').run('3'); });
    const r = await call(e, action, { post: x.post, topic: x.topic, text: 'Forbidden edit', action: 'pin' }, { user: '3' });
    assert.equal(r.status, 403);
    assert.equal((await ok(e, `topic?id=${x.topic}`)).posts[0].text, 'First post');
    assert.equal(e.db.prepare('SELECT COUNT(*) AS n FROM web_audit').get().n, 0);
  }
  const e = await forumEnvironment(t), x = await create(e);
  beforeNextBatch(e, async () => { e.db.prepare('UPDATE web_users SET mute_until=? WHERE id=?').run(NOW + 10000, '1'); });
  assert.equal((await call(e, 'edit', { post: x.post, text: 'Muted edit' })).body.error, 'muted');
});

test('in-flight creation respects new read-only sections and rolls back on storage failure', async t => {
  const e = await forumEnvironment(t);
  beforeNextBatch(e, async () => { e.db.prepare('UPDATE web_forum_sections SET read_only=1 WHERE game_id=? AND id=?').run('survival-chaos', 'talk'); });
  assert.equal((await call(e, 'new', { sec: 'talk', title: 'Topic title', text: 'Post body' })).body.error, 'read_only');
  e.db.exec("CREATE TEMP TRIGGER fail_post BEFORE INSERT ON web_forum_posts BEGIN SELECT RAISE(ABORT,'injected failure'); END");
  await assert.rejects(create(e, {}, { user: '3' }), /injected failure/);
  assert.equal(e.db.prepare('SELECT COUNT(*) AS n FROM web_forum_topics').get().n, 0);
  assert.equal(e.db.prepare('SELECT COUNT(*) AS n FROM web_forum_cooldowns').get().n, 0);
});

test('moderation and its audit entry commit together', async t => {
  const e = await forumEnvironment(t), x = await create(e);
  e.db.exec("CREATE TEMP TRIGGER fail_audit BEFORE INSERT ON web_audit BEGIN SELECT RAISE(ABORT,'audit failure'); END");
  for (const action of ['pin', 'delete']) await assert.rejects(ok(e, 'mod', { topic: x.topic, action }, { user: '3' }), /audit failure/);
  const d = await ok(e, `topic?id=${x.topic}`);
  assert.equal(d.topic.pinned, false); assert.equal(d.total, 1);
});

test('concurrent section replacements compare revisions and cannot combine configurations', async t => {
  const e = await forumEnvironment(t), ctx = context(e, '/admin/sections', {}, { user: '4' });
  const initial = await getForumSections(ctx);
  const variants = ['one', 'two'].map(name => initial.map((c, i) => ({ ...c, en: i ? c.en : name })));
  raceBatches(e);
  const r = await Promise.allSettled(variants.map(cats => setForumSections(ctx, cats)));
  assert.equal(r.filter(x => x.status === 'fulfilled').length, 1);
  assert.equal(r.find(x => x.status === 'rejected').reason.message, 'conflict');
  const final = await getForumSections(ctx);
  assert.equal(final[0].en, r[0].status === 'fulfilled' ? 'one' : 'two');
  assert.equal(e.db.prepare('SELECT COUNT(*) AS n FROM web_audit').get().n, 1);
});

test('section removal racing a new topic rolls back instead of losing or orphaning the topic', async t => {
  const e = await forumEnvironment(t), ctx = context(e, '/admin/sections', {}, { user: '4' });
  const cats = (await getForumSections(ctx)).map(c => ({ ...c, items: c.items.filter(s => s.id !== 'talk') }));
  let created;
  beforeNextBatch(e, async () => { created = await create(e); });
  await assert.rejects(setForumSections(ctx, cats), /conflict/);
  assert.equal((await ok(e, `topic?id=${created.topic}`)).section.id, 'talk');
  assert.equal(e.db.prepare('SELECT revision FROM web_forum_config WHERE game_id=?').get('survival-chaos').revision, 0);
  const saved = await setForumSections(ctx, cats, { talk: 'guides' });
  assert.equal(saved.flatMap(c => c.items).find(s => s.id === 'guides').topics, 1);
});
