import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { patchChanges, areaOf, objectOf, techMarkdown, describe } from '../src/web-map-git.js';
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
  "@@ -10,8 +10,8 @@ class FootmanDef",
  "   new UnitDefinition('h000', 'hfoo')",
  "-    ..setHitPoints(400)",
  "+    ..setHitPoints(450)",
  "-    ..setTooltipExtended(\"Deals 20 damage to nearby enemies.\")",
  "+    ..setTooltipExtended(\"Deals 25 damage to nearby enemies.\")",
  "-    ..setManaCost(1, 46)",
  "-    ..setManaCost(2, 42)",
  "+    ..setManaCost(1, 50)",
  "+    ..setManaCost(2, 50)",
  "-    let x = foo(3)",
  "+    let x = bar(4)",
].join('\n');

test('a data line changed reads as its field and numbers; code is left out', () => {
  const { changes, text } = patchChanges(PATCH);
  assert.deepEqual(changes, ['HP 400 -> 450', 'Deals 20 -> 25 damage to nearby', 'mana cost 46/42 -> 50']);
  assert.equal(text, 0);
  assert.equal(patchChanges('@@ -1 +1 @@\n-  ..setTooltipExtended("Hits hard")\n+  ..setTooltipExtended("Hits very hard")').text, 1);
  // A tooltip's table of numbers as strings is a text, the real effect a change.
  const hide = patchChanges('@@ -1,3 +1,3 @@\n-                        ..add(asList("5", "3"))\n-                        ..add(asList("10", "6"))\n-    ..addEffectHitPointRegeneration(3.0, 3.0)\n'
    + '+                        ..add(asList("5", "1.5"))\n+                        ..add(asList("10", "3"))\n+    ..addEffectHitPointRegeneration(1.5, 1.5)');
  assert.deepEqual(hide.changes, ['effect hit point regeneration 3 -> 1.5']);
  assert.equal(hide.text, 1);
  // Alone, the table is all there is to tell.
  assert.deepEqual(patchChanges('@@ -1,2 +1,2 @@\n-  ..add(asList("+25 dmg", "+25"))\n-  ..add(asList("+1 target", "+50"))\n+  ..add(asList("+25 dmg", "+15"))\n+  ..add(asList("+1 target", "+30"))'),
    { changes: ['tooltip +25/+50 -> +15/+30'], text: 0, code: 0, logic: [] });
  // A range is one number; floats as people write them.
  assert.deepEqual(patchChanges('@@ -1 +1 @@\n-  ..setTooltipExtended("Deals 60-120 damage")\n+  ..setTooltipExtended("Deals 40-80 damage")\n-  ..setCooldown(1, 2.40000001)\n+  ..setCooldown(1, 2.0)').changes,
    ['Deals 60-120 -> 40-80 damage', 'cooldown 2.4 -> 2']);
  assert.equal(patchChanges('@@ -1,2 +1,2 @@\n-  if u.isAlive()\n-    u.kill()\n+  if u.isAlive() and not u.isHero()\n+    u.kill()').code, 4);
  assert.deepEqual(['wurst/Races/BloodElf/Footman.wurst', 'wurst/Items/Sword.wurst', 'wurst/Main.wurst', 'wurst/Objects/Castles/MainCastleUndead.wurst'].map(areaOf),
    ['Blood Elf', 'Items', '', 'Undead']);
  assert.deepEqual(objectOf('wurst/Bonuses/Demon/MannorothsPets.wurst'), { kind: 'Bonus', name: 'Mannoroths Pets' });
});

test('the digest reads like patch notes: by race, balance numbers, descriptions, no code', () => {
  const { markdown: md, notes, info } = techMarkdown({ base_commit: { sha: 'aaaaaaa1111' },
    commits: [commit('bbbbbbb2222', '2026-10-01T00:00:00Z', 'Footman HP and mana cost buff'), commit('ccccccc3333', '2026-10-02T00:00:00Z', 'Fix123'),
      commit('ddddddd4444', '2026-10-02T00:00:00Z', 'Merge branch x', 2)],
    files: [{ filename: 'wurst/Races/Human/Footman.wurst', status: 'modified', patch: PATCH },
      { filename: 'wurst/Bonuses/Human/HolyLight.wurst', status: 'modified', patch: '@@ -1 +1 @@\n-  ..setTooltipExtended("Heals a lot")\n+  ..setTooltipExtended("Heals much")' },
      { filename: 'wurst/Heroes/Human/Uther.wurst', status: 'added', patch: '@@ -0,0 +1 @@\n+  ..setTooltipExtended("Calls down a holy light that heals 200.0 HP.")' },
      { filename: 'wurst/Races/Human/Paladin.wurst', status: 'modified', patch: '@@ -1,2 +1,2 @@\n-  if u.isAlive()\n-    u.kill()\n+  if u.isAlive() and not u.isHero()\n+    u.kill()' }, { filename: 'wurst/Objects/HeroAbilities/Human/UtherAbilities.wurst', status: 'added' },
      { filename: 'wurst/Races/Venthyr/LoyalServant.wurst', status: 'modified', additions: 300, deletions: 240, patch: '@@ -1 +1 @@\n-  ..setHitPoints(1)\n+  ..setHitPoints(2)' },
      { filename: 'wurst/Races/Fell Orc/Guldan.wurst', status: 'added' }, { filename: 'wurst/Races/Fel Orc/Grunt.wurst', status: 'modified', patch: '@@ -1 +1 @@\n-  ..setArmor(1)\n+  ..setArmor(2)' },
      { filename: 'wurst/Triggers/Spawn.wurst', status: 'modified', patch: '@@ -1 +1 @@\n-  ..setArmor(1)\n+  ..setArmor(2)' },
      { filename: 'wurst/Heroes/HeroesIconsTauren.wurst', status: 'modified', patch: '@@ -1 +1 @@\n-  ..setArmor(1)\n+  ..setArmor(2)' },
      { filename: 'imports/footman.blp', status: 'added' }, { filename: 'README.md', status: 'modified' }, { filename: 'PATCHNOTES_1.60.md', status: 'added' }] }, 'en');
  // By race: bug fixes, balance changes, heroes; a hero's new abilities with the hero.
  assert.match(md, /^## :FellOrc: \*\*Fell Orc\*\*\n\n### Balance Changes\n\n- \*\*New:\*\* \*\*Guldan\*\*\n- \*\*Grunt\*\*: armor 1 -> 2\n\n## <:Human:1557848865510526987> \*\*Human\*\*\n\n### Bug Fixes\n\n- \*\*Paladin\*\*: logic changed\n\n### Balance Changes\n\n- \*\*Footman\*\*: HP 400 -> 450; Deals 20 -> 25 damage to nearby; mana cost 46\/42 -> 50\n\n### Heroes\n\n- \*\*New:\*\* \[Hero\] \*\*Uther\*\* — Calls down a holy light that heals 200 HP\./);
  // A file mostly written anew is a rework, its numbers not listed; one race spelt two ways is one.
  assert.match(md, /## <:Venthyr:1557848549733965974> \*\*Venthyr\*\*\n\n### Balance Changes\n\n- \*\*Reworked:\*\* \*\*Loyal Servant\*\*$/);
  // Texts alone, code and the map's machinery are left out; the editor's notes come apart.
  assert.doesNotMatch(md, /Fix123|Merge|README|let x|wurst|Commits|Spawn|Icons|HP 1 -> 2|Uther Abilities|Holy Light|-#|Graphics/);
  assert.equal(md.match(/Uther/g).length, 1);
  assert.match(info, /^Draft from git: aaaaaaa → ccccccc, 2 commits\..*Graphics and sounds: files: 1 added, 0 changed, 0 removed\. Patch notes changed in the repository: PATCHNOTES_1\.60\.md\.$/);
  assert.deepEqual(notes, ['PATCHNOTES_1.60.md']);
});

test('a change is named by its ability and field; looks are left out; code says what it handles', () => {
  const file = [
    "package Muradin",
    "let BOLT_NAME = \"|cffffcc00Storm Bolt|r [Q]\"",
    "@compiletime function bolt()",
    "\tnew AbilityDefinitionStormBolt(MURADIN_BOLT_ABIL)",
    "\t..setName(BOLT_NAME)",
    "\t..setCooldown(1, 12.0)",
    "\t..setLvlDataUnreal(\"Htb1\", 1, 1, 150.0)",
    "@compiletime function unit()",
    "\tcreateObjectDefinition(\"w3u\", 'H000', 'Hmkg')",
    "\t..setString(\"unam\", \"Muradin\")",
    "\t..setInt(\"ubpx\", 2)",
    "\t..setUnreal(\"ustp\", 1.0)",
    "function cast()",
    "\tif ab == 'A0BB'",
    "\t\tforUnitsInRange(u.getPos(), 700) (unit s) ->",
    "\t\t\ts.kill()",
    "\t\t\ts.addHP(10)",
    "\tcreateObjectDefinition(\"w3a\", 'A0BB', 'AOcl')",
    "\t..setString(\"anam\", \"Thunder Clap\")",
  ].join('\n');
  const patch = ['@@ -6,7 +6,7 @@', "-\t..setCooldown(1, 10.0)", "+\t..setCooldown(1, 12.0)", "-\t..setLvlDataUnreal(\"Htb1\", 1, 1, 100.0)", "+\t..setLvlDataUnreal(\"Htb1\", 1, 1, 150.0)",
    ' @compiletime function unit()', " \tcreateObjectDefinition(\"w3u\", 'H000', 'Hmkg')", " \t..setString(\"unam\", \"Muradin\")",
    "-\t..setInt(\"ubpx\", 1)", "+\t..setInt(\"ubpx\", 2)", "-\t..setUnreal(\"ustp\", 1.5)", "+\t..setUnreal(\"ustp\", 1.0)",
    '@@ -15,2 +15,3 @@', "-\t\tforUnitsInRange(u.getPos(), 600) (unit s) ->", "+\t\tforUnitsInRange(u.getPos(), 700) (unit s) ->", " \t\t\ts.kill()", "+\t\t\ts.addHP(10)"].join('\n');
  const r = patchChanges(patch, file, 'Muradin');
  // The button's place is left out; the hero's own stat needs no name before it.
  assert.deepEqual(r.changes, ['Storm Bolt (cooldown 10 -> 12, damage 100 -> 150)', 'strength per level 1.5 -> 1', 'Thunder Clap (for units in range 600 -> 700)']);
  assert.deepEqual(r.logic, ['Thunder Clap']);
  // Without the file, its patch's lines are all there is.
  assert.deepEqual(patchChanges(patch, null, 'Muradin').changes.slice(0, 2), ['cooldown 10 -> 12', 'damage 100 -> 150']);
});

test('what a new object does comes from its tooltip, joined over lines, colour codes gone', () => {
  assert.equal(describe(['+  ..setName("Holy Light")', '+  ..setTooltipNormalExtended("|cffffcc00Calls|r down a holy light " +', '+    "that heals " + HEAL.toString() + " HP.|nCooldown: 10 s.")',
    '+  ..setIcon("ReplaceableTextures\\\\CommandButtons\\\\BTNHolyBolt.blp")'].join('\n')), 'Calls down a holy light that heals X HP. Cooldown: 10 s.');
  assert.equal(describe('+  ..setBuffTooltip("This unit is under the effects of Holy Light; it heals.")'), '');
  assert.ok(describe(`+  ..setTooltipExtended("${'word '.repeat(80)}")`).length <= 260);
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
      files: [{ filename: 'wurst/Races/Human/Footman.wurst', status: 'modified', additions: 3, deletions: 3, patch: PATCH }, { filename: 'PATCHNOTES_1.60.md', status: 'added' }] });
    if (u.pathname.endsWith('/contents/PATCHNOTES_1.60.md') && u.searchParams.get('ref') === 'bbbbbbb2222')
      return Response.json({ encoding: 'base64', content: btoa('## Buffs\n* Footman') });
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
  assert.match(diff.markdown, /## <:Human:1557848865510526987> \*\*Human\*\*\n\n### Изменения баланса\n\n- \*\*Footman\*\*: HP 400 -> 450/);
  assert.deepEqual(diff.patchnotes, [{ name: 'PATCHNOTES_1.60.md', text: '## Buffs\n* Footman' }]);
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
  // Asked for, the technical list comes last, under its own heading.
  const withTech = (await (await call(env, '/map/discord/preview', { method: 'POST', user: 'admin', body: { ...body, tech: true } })).json()).messages;
  assert.match(withTech.at(-1).content, /## 🧰 \*\*Technical changes\*\*\n\* secret internals$/);
  // Race blocks: a race's heading, its own categories inside, after what belongs to no race.
  const races = { ...body, sections: { global: '* Gold for kills', races: '## **Human**\n\n### Bug Fixes\n\n- Fixed **Footman**\n\n## Orc\n\n### Heroes\n\n- **Thrall**: armor 2 -> 4' } };
  const [r] = (await (await call(env, '/map/discord/preview', { method: 'POST', user: 'admin', body: races })).json()).messages;
  assert.match(r.content, /\n## \*\*Global Changes\*\*\n\* Gold for kills\n\n## <:human:1234567> \*\*Human\*\*\n### Bug Fixes\n\n- Fixed \*\*Footman\*\*\n\n## <:Orc:1557848570625917020> \*\*Orc\*\*\n### Heroes\n\n- \*\*Thrall\*\*: armor 2 -> 4$/);
  const re = (await (await call(env, '/map/discord/preview', { method: 'POST', user: 'admin', body: { ...races, format: 'embeds' } })).json()).messages;
  assert.deepEqual(re.flatMap(m => m.embeds.map(e => [e.title, e.description])),
    [['🌐 Global changes', '* Gold for kills'], ['<:human:1234567> Human', '**Bug Fixes**\n\n- Fixed **Footman**'], ['<:Orc:1557848570625917020> Orc', '**Heroes**\n\n- **Thrall**: armor 2 -> 4']]);
});

test('past GitHub 300 files the source files come from the trees and are compared here', async t => {
  const env = await fixture(t), real = globalThis.fetch, asked = [];
  t.after(() => { globalThis.fetch = real; });
  env.GITHUB_MAP_TOKEN = 'test-token';
  const gfx = Array.from({ length: 300 }, (_, i) => ({ filename: `imports/x${i}.blp`, status: 'added' }));
  const text = { b1: "  new UnitDefinition('h000', 'hfoo')\n    ..setHitPoints(400)\n", b2: "  new UnitDefinition('h000', 'hfoo')\n    ..setHitPoints(450)\n" };
  let graphql = true;
  globalThis.fetch = async (url, init = {}) => {
    const u = new URL(url);
    asked.push(u.pathname);
    if (u.pathname.includes('/compare/')) return Response.json({ base_commit: { sha: 'aaaaaaa1111', commit: { tree: { sha: 't1' } } },
      commits: [{ ...commit('bbbbbbb2222', '2026-10-02T00:00:00Z', 'x'), commit: { message: 'x', committer: { date: '2026-10-02' }, tree: { sha: 't2' } } }], files: gfx });
    if (u.pathname.endsWith('/git/trees/t1')) return Response.json({ tree: [{ path: 'wurst/Races/Human/Footman.wurst', type: 'blob', sha: 'b1' }, { path: 'wurst/Triggers/Spawn.wurst', type: 'blob', sha: 's1' }] });
    if (u.pathname.endsWith('/git/trees/t2')) return Response.json({ tree: [{ path: 'wurst/Races/Human/Footman.wurst', type: 'blob', sha: 'b2' }, { path: 'wurst/Triggers/Spawn.wurst', type: 'blob', sha: 's2' },
      ...gfx.map((f, i) => ({ path: f.filename, type: 'blob', sha: 'g' + i }))] });
    if (u.pathname === '/graphql') {
      if (!graphql) return new Response('', { status: 502 });
      const ids = [...JSON.parse(init.body).query.matchAll(/b(\d+):object\(oid:"(\w+)"\)/g)];
      return Response.json({ data: { repository: Object.fromEntries(ids.map(([, i, oid]) => [`b${i}`, { text: text[oid] }])) } });
    }
    const blob = /\/git\/blobs\/(\w+)$/.exec(u.pathname);
    if (blob) return Response.json({ encoding: 'base64', content: btoa(text[blob[1]]) });
    return new Response('', { status: 500 });
  };
  for (const viaGraphql of [true, false]) {
    graphql = viaGraphql, asked.length = 0;
    const diff = await (await call(env, '/map/git/compare?from=aaaaaaa1111&to=bbbbbbb2222&lang=en', { user: 'admin' })).json();
    assert.match(diff.markdown, /## <:Human:1557848865510526987> \*\*Human\*\*\n\n### Balance Changes\n\n- \*\*Footman\*\*: HP 400 -> 450/);
    assert.match(diff.info, /files: 300 added/);
    // The map's machinery is not read.
    assert.ok(!asked.some(p => /blobs\/s/.test(p)));
  }
});

test('the balance developers read the patch notes of every branch, each text once', async t => {
  const env = await fixture(t), real = globalThis.fetch;
  t.after(() => { globalThis.fetch = real; });
  env.GITHUB_MAP_TOKEN = 'test-token';
  const file = (name, sha) => ({ type: 'file', name, sha });
  globalThis.fetch = async url => {
    const u = new URL(url), ref = u.searchParams.get('ref');
    if (u.pathname.endsWith('/branches')) return Response.json([{ name: 'main' }, { name: '1.59_New' }, { name: 'old' }]);
    if (u.pathname.endsWith('/contents')) return ref === 'main' ? Response.json([file('README.md', 'r1')])
      : ref === 'old' ? new Response('', { status: 404 })
      : Response.json([file('PATCHNOTES_1.59a_fix1.md', 'b1'), file('PATCHNOTES_1.59.md', 'b2'), file('war3map.j', 'x')]);
    if (u.pathname.endsWith('/git/blobs/b1')) return Response.json({ encoding: 'base64', content: btoa('## **Dwarf**\n* Grenadier') });
    if (u.pathname.endsWith('/git/blobs/b2')) return Response.json({ encoding: 'base64', content: btoa('## **Human**') });
    return new Response('', { status: 500 });
  };
  for (const user of [undefined, 'alice', 'moderator']) assert.notEqual((await call(env, '/map/git/patchnotes', { user })).status, 200, String(user));
  const { notes } = await (await call(env, '/map/git/patchnotes', { user: 'admin' })).json();
  assert.deepEqual(notes.map(n => [n.version, n.text]).sort(), [['1.59', '## **Human**'], ['1.59a fix1', '## **Dwarf**\n* Grenadier']]);
});
