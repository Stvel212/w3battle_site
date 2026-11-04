import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { patchLines, areaOf, techMarkdown } from '../src/web-map-git.js';
import { fixture, webRequest } from './web-auth-helpers.js';

async function call(env, path, options = {}) {
  const request = webRequest(path, options);
  try {
    return await webRoute(request, env, env.DB, new URL(request.url));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status);
  }
}
const commit = (sha, date, message, parents = 1) => ({ sha, commit: { message, committer: { date } }, author: { login: 'dev' }, parents: Array(parents).fill({}) });
const PATCH = [
  "@@ -10,6 +10,6 @@ class FootmanDef",
  "   new UnitDefinition('h000', 'hfoo')",
  "-    ..setHitPoints(400)",
  "+    ..setHitPoints(450)",
  "-    ..setTooltipExtended(\"Deals 20 damage to nearby enemies.\")",
  "+    ..setTooltipExtended(\"Deals 25 damage to nearby enemies.\")",
  "-    let x = foo()",
  "+    let x = bar()",
].join('\n');

test('a field changed in the source shows under its object, other code only counted', () => {
  const { lines, code } = patchLines(PATCH);
  assert.equal(lines.length, 2);
  assert.match(lines[0], /^\* `h000`: .*\*\*\.\.setHitPoints\(400\)\*\* -> \*\*\.\.setHitPoints\(450\)\*\*/);
  assert.match(lines[1], /^\* `h000`: .*\*\*20\*\* -> \*\*25\*\*/);
  assert.equal(code, 2);
  assert.deepEqual(['wurst/Races/Human/Footman.wurst', 'wurst/Items/Sword.wurst', 'wurst/Main.wurst', 'wurst/Castles/MainCastleUndead.wurst'].map(areaOf),
    ['Human', 'Items', 'Global', 'Undead']);
});

test('the digest lists the commits and the files by area, graphics only counted', () => {
  const md = techMarkdown({ base_commit: { sha: 'aaaaaaa1111' },
    commits: [commit('bbbbbbb2222', '2026-10-01T00:00:00Z', 'Footman HP'), commit('ccccccc3333', '2026-10-02T00:00:00Z', 'Merge', 2)],
    files: [{ filename: 'wurst/Races/Human/Footman.wurst', status: 'modified', additions: 3, deletions: 3, patch: PATCH },
      { filename: 'imports/footman.blp', status: 'added' }, { filename: 'README.md', status: 'modified' }] }, 'en');
  assert.match(md, /^\*\*aaaaaaa → bbbbbbb\*\* · commits: 1 · files: 3/);
  assert.match(md, /\* 2026-10-01 `bbbbbbb` Footman HP/);
  assert.doesNotMatch(md, /Merge/);
  assert.match(md, /### Human\n\*\*`Races\/Human\/Footman\.wurst`\*\* \+3 −3/);
  assert.match(md, /\(2 lines of other code\)/);
  assert.match(md, /\*\*Graphics and sounds\*\*: files: 1 added, 0 changed, 0 removed/);
  assert.doesNotMatch(md, /README/);
});

test('admins read the map repository through GitHub with the read-only token', async t => {
  const env = await fixture(t), asked = [], real = globalThis.fetch;
  t.after(() => { globalThis.fetch = real; });
  assert.deepEqual([(await call(env, '/map/git/commits', { user: 'admin' })).status], [503]);
  env.GITHUB_MAP_TOKEN = 'test-token';
  globalThis.fetch = async (url, init = {}) => {
    asked.push([String(url), init.headers?.Authorization, init.headers?.['User-Agent']]);
    const u = new URL(url);
    if (u.pathname.endsWith('/SurvivalChaosReborn')) return Response.json({ default_branch: 'main' });
    if (u.pathname.endsWith('/branches')) return Response.json([{ name: 'main' }, { name: 'dev' }]);
    if (u.pathname.endsWith('/commits')) return u.searchParams.get('sha') === 'nope' ? new Response('', { status: 404 })
      : Response.json([commit('bbbbbbb2222', '2026-10-02T00:00:00Z', 'Footman HP\n\nlonger text'), commit('aaaaaaa1111', '2026-10-01T00:00:00Z', 'Start')]);
    if (u.pathname.includes('/compare/aaaaaaa1111...bbbbbbb2222')) return Response.json({ base_commit: { sha: 'aaaaaaa1111' },
      commits: [commit('bbbbbbb2222', '2026-10-02T00:00:00Z', 'Footman HP')],
      files: [{ filename: 'wurst/Races/Human/Footman.wurst', status: 'modified', additions: 3, deletions: 3, patch: PATCH }] });
    return new Response('', { status: 500 });
  };
  assert.equal((await call(env, '/map/git/commits', { user: 'moderator' })).status, 403);
  const list = await (await call(env, '/map/git/commits', { user: 'admin' })).json();
  assert.deepEqual([list.branch, list.branches, list.commits.map(c => [c.sha.slice(0, 7), c.date, c.message])],
    ['main', ['main', 'dev'], [['bbbbbbb', '2026-10-02', 'Footman HP'], ['aaaaaaa', '2026-10-01', 'Start']]]);
  assert.ok(asked.every(([url, auth, agent]) => url.startsWith('https://api.github.com/repos/Stvel212/SurvivalChaosReborn')
    && auth === 'Bearer test-token' && agent === 'w3battle-site'));
  assert.equal((await call(env, '/map/git/commits?branch=nope', { user: 'admin' })).status, 404);
  assert.equal((await call(env, '/map/git/commits?branch=a%20b', { user: 'admin' })).status, 400);
  assert.equal((await call(env, '/map/git/compare?from=xyz&to=bbbbbbb2222', { user: 'admin' })).status, 400);
  const diff = await (await call(env, '/map/git/compare?from=aaaaaaa1111&to=bbbbbbb2222&lang=ru', { user: 'admin' })).json();
  assert.match(diff.markdown, /\*\*Коммиты\*\*\n\* 2026-10-02 `bbbbbbb` Footman HP/);
  assert.match(diff.markdown, /### Human/);
});

test('the Discord preview gives the messages the webhook would post, without the technical list', async t => {
  const env = await fixture(t);
  const body = { version: '1.60', released: Date.UTC(2026, 10, 1), lang: 'en', role: '123456789',
    emojis: { Human: '<:human:1234567>' }, sections: { buffs: '### Human\n* Footman HP 400 -> 450', tech: '* secret internals' } };
  assert.equal((await call(env, '/map/discord/preview', { method: 'POST', user: 'moderator', body })).status, 403);
  const { messages } = await (await call(env, '/map/discord/preview', { method: 'POST', user: 'admin', body })).json();
  assert.equal(messages.length, 1);
  assert.match(messages[0].content, /^# Survival Chaos Reborn 1\.60\n<@&123456789>\n\n## <:human:1234567> \*\*Human\*\*\n### Buffs\n\* Footman HP 400 -> 450$/);
  const long = { ...body, sections: { buffs: Array.from({ length: 120 }, (_, i) => `* Line ${i} ${'x'.repeat(40)}`).join('\n') } };
  const plain = (await (await call(env, '/map/discord/preview', { method: 'POST', user: 'admin', body: long })).json()).messages;
  const nitro = (await (await call(env, '/map/discord/preview', { method: 'POST', user: 'admin', body: { ...long, limit: 4000 } })).json()).messages;
  assert.ok(plain.length > nitro.length && nitro.length >= 2);
  assert.ok(plain.every(m => m.content.length <= 2000) && nitro.every(m => m.content.length <= 4000));
  const embeds = (await (await call(env, '/map/discord/preview', { method: 'POST', user: 'admin', body: { ...body, format: 'embeds' } })).json()).messages;
  assert.deepEqual(embeds.flatMap(m => m.embeds.map(e => e.title)), ['⬆️ Buffs']);
  assert.equal((await call(env, '/map/discord/preview', { method: 'POST', user: 'admin', body: { ...body, role: 'x' } })).status, 400);
});
