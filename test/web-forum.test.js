import test from 'node:test';
import assert from 'node:assert/strict';
import { forumEnvironment, NOW, call, ok, create, context } from './web-forum-fixture.js';
import { getForumSections, setForumSections, recentForumPosts, forumPostsBy } from '../src/web-forum.js';
import { client, languagePacks, plain } from './web-client-helpers.js';

test('public index has the contributor categories, locale, empty counters, and no credentials requirement', async t => {
  const e = await forumEnvironment(t);
  const r = await call(e, 'index?lang=en', undefined, { user: null });
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('Cache-Control'), 'no-store');
  assert.deepEqual(Object.keys(r.body).sort(), ['cats', 'latest', 'me', 'online', 'stats']);
  assert.deepEqual(r.body.stats, { topics: 0, posts: 0, authors: 0, members: 6 });
  assert.equal(r.body.me, null);
  assert.equal(r.body.cats.length, 4);
  assert.equal(r.body.cats.flatMap(c => c.sections).length, 9);
  assert.deepEqual(r.body.cats[0].sections[0], { id: 'news', title: 'News & announcements',
    ro: true, icon: 'news', desc: 'Site news, seasons, tournaments and prizes', topics: 0, posts: 0, last: null });
  assert.equal((await ok(e, 'index')).cats[0].title, 'Общее');
  // The names are kept in two languages: the site's other eight get the English ones and translate them.
  for (const locale of ['de', 'pt-BR', 'zh']) assert.deepEqual((await ok(e, 'index?lang=' + locale)).cats, r.body.cats, locale);
  assert.equal((await call(e, 'index', undefined, { method: 'HEAD' })).body, null);
  assert.equal(await call(e, '/unrelated'), null);
});

test('the page names the sections in the visitor\'s language in every answer and leaves the players\' words as they are', async t => {
  const e = await forumEnvironment(t), c = await client(), pack = languagePacks.uk;
  // A topic whose title and text are the English names of sections: a player's words, not the site's.
  const { topic } = await create(e, { title: 'Rules', text: 'General' });
  await ok(e, 'reply', { topic, text: 'Community' }, { user: '2', now: NOW + 1 });
  c.run('lang="uk"');
  const shown = async path => plain(c.run(`forumNames(${JSON.stringify(await ok(e, path + 'lang=uk'))})`));
  const said = await ok(e, 'index?lang=en'), index = await shown('index?');
  const names = d => d.cats.flatMap(x => [x.title, ...x.sections.flatMap(s => [s.title, s.desc])]);
  assert.deepEqual(names(index), names(said).map(x => pack[x] ?? x));
  assert.deepEqual(names(said).filter(x => x && !pack[x]), ['Survival Chaos']);
  assert.deepEqual([index.latest.length, index.latest[0].title, index.cats[0].sections.find(s => s.id === 'talk').last.title], [2, 'Rules', 'Rules']);
  const talk = said.cats[0].sections.find(s => s.id === 'talk');
  const section = await shown('section?id=talk&'), page = await shown(`topic?id=${topic}&`), found = await shown('search?q=general&');
  assert.deepEqual([section.section.title, section.section.desc, section.topics[0].title], [pack[talk.title], pack[talk.desc], 'Rules']);
  assert.deepEqual([page.section.title, page.topic.title, page.posts.map(p => p.text)], [pack[talk.title], 'Rules', ['General', 'Community']]);
  assert.deepEqual([found.results[0].secTitle, found.results[0].title, found.results[0].snip], [pack[talk.title], 'Rules', 'General']);
});

test('topic, reply, edit, and delete preserve exact UI shapes and raw untrusted text', async t => {
  const e = await forumEnvironment(t);
  const title = '  <img src=x onerror=alert(1)> & "title"  ';
  const text = '  [quote=Player]<script>alert(1)</script> &amp;[/quote]\r\n\n[code]  a < b\n\n\n\n[/code]  ';
  const first = await create(e, { title, text });
  assert.deepEqual(Object.keys(first).sort(), ['post', 'topic']);
  assert.ok(Number.isSafeInteger(first.post) && Number.isSafeInteger(first.topic));
  const second = await ok(e, 'reply', { topic: first.topic, text: 'A reply' }, { user: '2', now: NOW + 1 });
  let d = await ok(e, `topic?id=${first.topic}&lang=en`);
  assert.deepEqual(d.topic, { id: first.topic, sec: 'talk', title, bt: 'Alpha#1234', at: NOW, pinned: false,
    locked: false, replies: 1, last: { id: second.post, bt: 'Beta#1234', at: NOW + 1 }, first: first.post });
  assert.deepEqual(d.section, { id: 'talk', title: 'Community', ro: false });
  assert.deepEqual(d.posts[0], { id: first.post, n: 1, bt: 'Alpha#1234', at: NOW, text, edited: null });
  assert.deepEqual(d.authors['alpha#1234'], { posts: 1, since: NOW - 86400000, admin: false, role: null });
  assert.deepEqual(d.me, { battletag: 'Alpha#1234', admin: false });
  assert.equal(d.editMinutes, 1440);
  assert.deepEqual(await ok(e, 'edit', { post: first.post, text, title: 'Changed title' }, { now: NOW + 10 }), { ok: true });
  d = await ok(e, `topic?id=${first.topic}`);
  assert.equal(d.topic.title, 'Changed title'); assert.equal(d.posts[0].edited, NOW + 10);
  await ok(e, 'edit', { post: second.post, text: 'Edited reply', title: 'Must not change title' }, { user: '2' });
  assert.equal((await ok(e, `topic?id=${first.topic}`)).topic.title, 'Changed title');
  assert.deepEqual(await ok(e, 'delete', { post: second.post }, { user: '2' }), { ok: true, topicDeleted: false, sec: 'talk' });
  d = await ok(e, 'index');
  assert.deepEqual(d.stats, { topics: 1, posts: 1, authors: 1, members: 6 });
  assert.deepEqual(d.latest, [{ post: first.post, topic: first.topic, title: 'Changed title', bt: 'Alpha#1234', at: NOW, first: true }]);
  assert.equal(await forumPostsBy(context(e, 'index'), 'ALPHA#1234'), 1);
  assert.deepEqual(await ok(e, 'delete', { post: first.post }, { user: '3' }), { ok: true, topicDeleted: true, sec: 'talk' });
  assert.equal(e.db.prepare('SELECT COUNT(*) AS n FROM web_forum_posts').get().n, 0);
  assert.equal((await call(e, `topic?id=${first.topic}`)).status, 404);
});

test('section and post pagination are deterministic with ties, pinning, clamping and permalinks', async t => {
  const e = await forumEnvironment(t), topics = [];
  for (let i = 0; i < 27; i++) topics.push(await create(e, { title: 'Topic ' + i }, { user: '3' }));
  const pinned = topics[0];
  await ok(e, 'mod', { topic: pinned.topic, action: 'pin' }, { user: '3' });
  const firstPage = await ok(e, 'section?id=talk&page=1');
  assert.equal(firstPage.topics[0].id, pinned.topic);
  assert.deepEqual([firstPage.total, firstPage.page, firstPage.pages, firstPage.per], [27, 1, 2, 25]);
  const lastPage = await ok(e, 'section?id=talk&page=9999');
  assert.equal(lastPage.page, 2); assert.equal(lastPage.topics.length, 2);
  assert.equal(new Set([...firstPage.topics, ...lastPage.topics].map(t => t.id)).size, 27);
  assert.equal((await ok(e, 'section?id=talk&page=NaN')).page, 1);
  let last;
  for (let i = 0; i < 42; i++) last = await ok(e, 'reply', { topic: pinned.topic, text: 'Reply ' + i }, { user: '3' });
  const page = await ok(e, `topic?id=${pinned.topic}&post=${last.post}&page=1`);
  assert.deepEqual([page.total, page.page, page.pages, page.per], [43, 3, 3, 20]);
  assert.deepEqual(page.posts.map(p => p.n), [41, 42, 43]);
  assert.equal(page.posts.at(-1).id, last.post);
  await ok(e, 'delete', { post: page.posts[0].id }, { user: '3' });
  const after = await ok(e, `topic?id=${pinned.topic}&post=${last.post}`);
  assert.deepEqual(after.posts.map(p => p.n), [41, 42]);
  assert.equal(after.authors['mod#1234'].posts, 68);
  assert.equal((await ok(e, `topic?id=${pinned.topic}&post=${topics[1].post}`)).page, 1);
});

test('search covers title, text, current Unicode author, snippets, bounds and edit/delete updates', async t => {
  const e = await forumEnvironment(t);
  const x = await create(e, { title: 'БАЛАНС races', text: '[b]ПРИВЕТ[/b] <script>test</script> literal %_ value' }, { user: '5' });
  let d = await ok(e, 'search?lang=en&q=' + encodeURIComponent('баланс привет игрок'));
  assert.equal(d.results.length, 1);
  assert.deepEqual(d.results[0], { post: x.post, topic: x.topic, title: 'БАЛАНС races', sec: 'talk', secTitle: 'Community',
    bt: 'Игрок#1234', at: NOW, snip: 'ПРИВЕТ <script>test</script> literal %_ value' });
  assert.equal((await ok(e, 'search?q=%25_')).results.length, 1);
  assert.deepEqual(await ok(e, 'search?q=a'), { results: [] });
  e.db.prepare('UPDATE web_users SET battletag=? WHERE id=?').run('НОВЫЙ#1234', '5');
  assert.equal((await ok(e, 'search?q=' + encodeURIComponent('новый'))).results.length, 1);
  await ok(e, 'edit', { post: x.post, title: 'Updated topic', text: 'Replacement text' }, { user: '5' });
  assert.deepEqual(await ok(e, 'search?q=' + encodeURIComponent('привет')), { results: [] });
  assert.equal((await ok(e, 'search?q=replacement')).results.length, 1);
  for (let i = 0; i < 53; i++) await ok(e, 'reply', { topic: x.topic, text: 'Replacement reply ' + i }, { user: '3' });
  assert.equal((await ok(e, 'search?q=replacement')).results.length, 50);
  await ok(e, 'mod', { topic: x.topic, action: 'delete' }, { user: '3' });
  assert.deepEqual(await ok(e, 'search?q=replacement'), { results: [] });
});

test('all moderation actions update the same durable records and audit log', async t => {
  const e = await forumEnvironment(t), x = await create(e);
  for (const [action, field, value] of [['pin', 'pinned', true], ['unpin', 'pinned', false], ['lock', 'locked', true], ['unlock', 'locked', false], ['move', 'sec', 'guides']]) {
    assert.deepEqual(await ok(e, 'mod', { topic: x.topic, action, sec: 'guides' }, { user: '3' }), { ok: true });
    assert.equal((await ok(e, `topic?id=${x.topic}`)).topic[field], value);
  }
  assert.equal((await ok(e, 'section?id=talk')).total, 0);
  assert.equal((await ok(e, 'section?id=guides')).total, 1);
  await ok(e, 'mod', { topic: x.topic, action: 'delete' }, { user: '3' });
  assert.deepEqual(e.db.prepare('SELECT action FROM web_audit ORDER BY id').all().map(r => r.action),
    ['forum.pin', 'forum.unpin', 'forum.lock', 'forum.unlock', 'forum.move', 'forum.delete']);
});

test('game and global forums isolate posts, counters, searches, configuration and mutations', async t => {
  const e = await forumEnvironment(t);
  const a = await create(e, { text: 'Private scope' });
  const b = await create(e, { text: 'Global scope' }, { game: 'global' });
  assert.equal((await ok(e, 'index', undefined, { game: 'global' })).stats.posts, 1);
  assert.equal((await ok(e, 'search?q=private', undefined, { game: 'global' })).results.length, 0);
  for (const [path, body] of [[`topic?id=${a.topic}`, undefined], ['reply', { topic: a.topic, text: 'No leak' }],
    ['edit', { post: a.post, text: 'No leak' }], ['delete', { post: a.post }], ['mod', { topic: a.topic, action: 'delete' }]]) {
    assert.equal((await call(e, path, body, { game: 'global', user: '3' })).status, 404);
  }
  assert.equal((await ok(e, `topic?id=${b.topic}`, undefined, { game: 'global' })).posts[0].text, 'Global scope');
  assert.equal((await call(e, 'index', undefined, { game: 'unsupported' })).body.error, 'game_not_found');
  const foreign = () => e.db.prepare('INSERT INTO web_forum_posts(game_id,topic_id,user_id,text,search_text,created_at,mutation_key) VALUES(?,?,?,?,?,?,?)')
    .run('global', a.topic, '1', 'Invalid', 'invalid', NOW, 'invalid-fk');
  assert.throws(foreign, /FOREIGN KEY/);
});

test('admin section helpers replace categories atomically, require moves, preserve text and scope', async t => {
  const e = await forumEnvironment(t), x = await create(e);
  const ctx = context(e, '/admin/sections', {}, { user: '4' });
  const cats = [{ cat: 'custom', ru: '<General>', en: 'Custom', items: [
    { id: 'new-talk', ru: ['<Community>', 'Raw & description'], en: ['New section', 'Description'], icon: 'talk', ro: false },
  ] }];
  await assert.rejects(setForumSections(ctx, cats), err => err.message === 'not_empty' && err.section === 'talk');
  const saved = await setForumSections(ctx, cats, { talk: 'new-talk' });
  assert.equal(saved[0].items[0].topics, 1); assert.equal(saved[0].ru, '<General>');
  assert.equal((await ok(e, `topic?id=${x.topic}`)).topic.sec, 'new-talk');
  assert.equal((await getForumSections(context(e, 'index', undefined, { game: 'global' }))).length, 4);
  const recent = await recentForumPosts(ctx, 99, 'first');
  assert.deepEqual(recent, { posts: [{ id: x.post, topic: x.topic, title: 'A topic', sec: 'new-talk', first: true,
    bt: 'Alpha#1234', at: NOW, text: 'First post', pinned: false, locked: false }], page: 1, pages: 1, total: 1 });
  await assert.rejects(setForumSections(context(e, '/admin/sections', {}, { user: '3' }), cats), /forbidden/);
  await assert.rejects(setForumSections(ctx, [...cats, ...cats]), /bad_category/);
  await assert.rejects(setForumSections(ctx, [{ ...cats[0], items: [...cats[0].items, ...cats[0].items] }]), /bad_section/);
});

test('validation rejects malformed input without mutating storage and accepts full Unicode posts', async t => {
  const e = await forumEnvironment(t);
  for (const [body, error] of [[{ sec: 'missing' }, 'bad_section'], [{ title: 'aa' }, 'short_title'],
    [{ text: 'x' }, 'empty'], [{ title: 'x'.repeat(101) }, 'long_title'], [{ text: 'x'.repeat(8001) }, 'too_long'],
    [{ text: '<x>\u0000</x>' }, 'invalid_text'], [{ text: {} }, 'empty']]) {
    const r = await call(e, 'new', { sec: 'talk', title: 'Valid title', text: 'Valid body', ...body });
    assert.equal(r.status, 400); assert.equal(r.body.error, error);
  }
  assert.equal((await ok(e, 'index')).stats.topics, 0);
  const text = '漢'.repeat(8000);
  const x = await create(e, { text });
  assert.equal((await ok(e, `topic?id=${x.topic}`)).posts[0].text, text);
  for (const raw of ['null', '[]', '{', 'false']) assert.equal((await call(e, 'new', undefined, { raw })).body.error, 'invalid_json');
  assert.equal((await call(e, 'new', {}, { headers: { 'Content-Type': 'text/plain' } })).status, 415);
  assert.equal((await call(e, 'new', {}, { raw: ' '.repeat(60001) })).status, 413);
  for (const id of ['nope', '-1', '1.5', '1e2', '9007199254740992', '99999']) assert.equal((await call(e, `topic?id=${id}`)).status, 404);
  assert.equal((await call(e, 'section?id=missing')).status, 404);
  assert.equal((await call(e, 'toString')).status, 404);
});
