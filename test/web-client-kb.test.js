import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client } from './web-client-helpers.js';
import { webpSize } from '../tools/kb-import.mjs';

const kb = new URL('../web/kb/', import.meta.url);
const load = async name => JSON.parse(await fs.readFile(new URL(name + '.json', kb), 'utf8'));

test('map tooltips keep only line breaks and colors; everything else is escaped', async () => {
  const c = await client();
  const fmt = s => c.run('fmtW3')(s);
  assert.equal(fmt('<span class="w3-colored" style="color: #ffcc00ff">Units:</span> <br/>+5%'),
    '<span class="w3c" style="--c:#ffcc00">Units:</span> <br>+5%');
  assert.equal(fmt('<script>alert(1)</script><img src=x onerror=alert(1)>'),
    '&lt;script&gt;alert(1)&lt;/script&gt;&lt;img src=x onerror=alert(1)&gt;');
  assert.equal(fmt('<span class="w3-colored" style="color: red">x</span>'), '&lt;span class=&quot;w3-colored&quot; style=&quot;color: red&quot;&gt;x');
  assert.equal(fmt('<span class="w3-colored" style="color: #00ff00ff">open'), '<span class="w3c" style="--c:#00ff00">open</span>');
  assert.equal(fmt('</span>a<hr/>b'), 'a<hr class="w3hr">b');
  // A number nobody knows, by its place in the map's data: a share in percent and a made-up id too.
  assert.equal(fmt('dealing <AOw2,DataA1> damage'), 'dealing … damage');
  assert.equal(fmt('slowing their movement by <AHtc,DataC1,%>% and attack rate by <AMd!,DataD1,%>%'),
    'slowing their movement by …% and attack rate by …%');
  assert.equal(c.run('w3Plain')('Lasts <ACs8,Dur1> <span class="w3-bold">seconds</span>, <AHtc,DataC1,%>%'), 'Lasts … seconds, …%');
  // A colour closed twice: the game shows nothing for the second end.
  assert.equal(fmt('(<span class="w3-colored" style="color: #ff0000ff">Thunderstorm</span>)|r  <br/>'),
    '(<span class="w3c" style="--c:#ff0000">Thunderstorm</span>)  <br>');
  assert.equal(c.run('w3Plain')('50 melee damage|r (900 range)'), '50 melee damage (900 range)');
  assert.equal(c.run('kbName')({ name: 'Templar Order [<span class="w3-colored" style="color: #ffcc00ff">W</span>]' }), 'Templar Order');
  assert.equal(c.run('kbName')({ name: 'Slam - [Level 1]' }), 'Slam');
  assert.equal(c.run('kbLevels')([50, 55, null]), '50 / 55');
  assert.equal(c.run('kbLevels')([45, 45, 45]), '45');
});

test('a name is shown once, without its levels and its hotkey', async () => {
  const c = await client(), name = s => c.run('kbName')({ id: 'A000', name: s });
  const gold = s => `[<span class="w3-colored" style="color: #ffcc00ff">${s}</span>]`;
  // The names of all the levels run together, and a level before the hotkey.
  assert.equal(name('Bash - [Level 1],Bash - [Level 2],Bash - [Level 3]'), 'Bash');
  assert.equal(name('Breath of Fire - [Level 1], Breath of Fire - [Level 2], Breath of Fire - [Level 1], Breath of Fire - [Level 2]'), 'Breath of Fire');
  assert.equal(name(`Runic Furnace - ${gold('Level 1')} ${gold('A')}`), 'Runic Furnace');
  // A comma and brackets of the name's own stay, and so does the address Balance makes of it.
  assert.equal(name('Animate Dead [Cost 150 | CD 300]'), 'Animate Dead [Cost 150 | CD 300]');
  assert.equal(name(`Bwonsamdi, Loa of Death ${gold('Q')}`), 'Bwonsamdi, Loa of Death');
  assert.equal(c.run('blSlug')(name(`Bwonsamdi, Loa of Death ${gold('Q')}`)), 'bwonsamdi-loa-of-death');
});

test('no version of the map has an ability named by its levels, and neither do the lab\'s tooltips', async () => {
  const c = await client(), kbName = c.run('kbName'), left = new Set(), older = new URL('../public/assets/kb-v1/', import.meta.url);
  const names = (o, file) => {
    if (!o || typeof o !== 'object') return;
    if (typeof o.name === 'string') {
      const shown = kbName(o), parts = shown.split(/,\s*/);
      if (/\[Level/i.test(shown) || new Set(parts).size < parts.length) left.add(`${file} ${o.id}: ${shown}`);
    }
    Object.values(o).forEach(x => names(x, file));
  };
  for (const dir of [kb, ...(await fs.readdir(older)).map(version => new URL(version + '/', older))])
    for (const file of (await fs.readdir(dir)).filter(f => f.endsWith('.json')))
      names(JSON.parse(await fs.readFile(new URL(file, dir), 'utf8')), dir.pathname.split('/').at(-2) + '/' + file);
  assert.deepEqual([...left], []);
  // The tooltips as the lab draws them, of the current version: the others go through the same code.
  for (const [code, key] of Object.entries((await load('index')).races)) {
    c.run('labRaceBody')(code, await load(key), {}, new Map(), new Map(), new Map());
    const { tips } = c.run('LAB');
    assert.ok(tips.length > 20, code);
    for (const tip of tips) assert.doesNotMatch(tip, /\[Level/i, code);
  }
});

test('a spell\'s figures are parts a narrow card can put under one another', async () => {
  const c = await client(), meta = c.run('kbSpellMeta');
  const [top, bottom, ...rest] = meta({ description: 'Deals damage in an area.', cooldown: [45, 40, 36], cost: [100, 70], range: [700], area: [150, 175] })
    .match(/<div class="kbmeta kbmline">.*?<\/div>/g).map(line => line.match(/<span>.*?<\/span>/g));
  assert.equal(rest.length, 0);
  // A list breaks after a slash only, never before its last number, and the unit keeps to that number.
  assert.match(top[0], /45&nbsp;\/ 40&nbsp;\/&nbsp;36&nbsp;[^ ·]+<\/span>$/);
  assert.match(top[1], /100&nbsp;\/&nbsp;70<\/span>$/);
  assert.match(bottom[0], /700<\/span>$/);
  assert.match(bottom[1], /150&nbsp;\/&nbsp;175<\/span>$/);
  // The dot opens the second part, where the style hides it when that part begins a line.
  for (const part of [top[1], bottom[1]]) assert.ok(part.startsWith('<span><i class="kbdot"> · </i>'));
  for (const part of [top[0], bottom[0]]) assert.doesNotMatch(part, /·/);
  assert.doesNotMatch(meta({ description: 'x', cost: [50] }), /·/);
});

test('icons are cut from the sprite at any size', async () => {
  const c = await client();
  const pack = { key: 'human', sprite: { w: 658, h: 658 }, icons: { hfoo: [66, 132, 64, 64], 'Rhar-1': [0, 0, 64, 64] } };
  const html = c.run('kbIcon')(pack, 'hfoo', 32, 'Footman');
  assert.match(html, /background-size:329px 329px/);
  assert.match(html, /background-position:-33px -66px/);
  assert.match(html, /aria-label="Footman"/);
  assert.match(c.run('kbIcon')(pack, 'Rhar', 40), /background-position:-0px -0px/);
  assert.match(c.run('kbIcon')(pack, 'zzzz', 40, '<b>'), /class="kbi blank"[^>]*aria-label="&lt;b&gt;"/);
});

test('every race of the site has knowledge-base data and every tab renders', async () => {
  const c = await client();
  const index = await load('index'), codes = Object.keys(c.run('G.races'));
  assert.equal(codes.length, 22);
  for (const code of codes) {
    const key = index.races[code];
    assert.ok(key, code);
    const pack = await load(key);
    assert.equal(pack.data.id, code);
    const sprite = await fs.readFile(new URL('img/' + key + '.webp', kb));
    assert.deepEqual(webpSize(sprite), pack.sprite);
    for (const tab of ['overview', 'fort', 'towers', 'bonuses', 'units', 'heroes']) {
      const html = c.run('kbRaceTab')(pack, tab);
      assert.ok(html.length > 200, code + ' ' + tab);
      assert.doesNotMatch(html, /<script|undefined|NaN|\[object Object\]/, code + ' ' + tab);
    }
    for (const h of pack.data.heroes) assert.ok(c.run('kbRaceTab')(pack, 'heroes').includes(c.run('esc')(c.run('w3Plain')(h.fullName || h.name))));
  }
});

test('artifacts, ultimates and the general rules render from their files', async () => {
  const c = await client();
  const art = c.run('kbArtifacts')(await load('artifacts')), ult = c.run('kbUltimates')(await load('ultimates')), misc = c.run('kbMisc')(await load('misc'));
  assert.match(art, /Orb of Energy/);
  assert.match(art, /Energy Shield/);
  assert.match(ult, /Teleport \/ Shiny Bag/);
  assert.match(misc, /<td class="n kbgood">200%<\/td>/);
  assert.match(misc, /Gold Mine/);
  for (const html of [art, ult, misc]) assert.doesNotMatch(html, /<script|undefined|NaN|\[object Object\]/);
});
