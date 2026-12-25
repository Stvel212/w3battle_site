import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client } from './web-client-helpers.js';

// The rating page keeps the places of what its tables bring (docs/performance.md, section 1): the season's rule stands
// over them from the start, and the first three - the new design's cards, the classic design's podium of a finished
// season - stand there at their full size. A ladder that stands under the other is not shown before the tables are there.

// The clock stands inside the winter season (number 1), whenever the tests run; season 0 is over by then, and number 2,
// made up here, has not begun.
const NOW = Date.UTC(2026, 11, 24, 12);
class Clock extends Date { constructor(...given) { given.length ? super(...given) : super(NOW); } static now() { return NOW; } }

// A season's view whose tables have not come yet. The parts the code fills later are found by its own selectors.
async function season({ newDesign = false, no = 1 } = {}) {
  const c = await client({ Date: Clock }), parts = new Map(), answers = [], removed = new Set();
  c.context.window.W3_NEW_DESIGN = newDesign, c.run(`SEASONS.push({ no: 2, from: Date.UTC(2027, 2, 1), to: Date.UTC(2027, 5, 1), name: "winter" }), SV.no = ${no}`);
  const part = () => ({ innerHTML: '', textContent: '', removeAttribute(name) { this.gone = name; } });
  const all = (selector, count) => parts.get(selector) ?? parts.set(selector, Array.from({ length: count }, part)).get(selector);
  const box = { innerHTML: '', isConnected: true, querySelector: (s) => all(s, 1)[0],
    querySelectorAll: (s) => s === '.srule' ? all(s, 2) : s.split(',').map((one) => ({ remove: () => removed.add(one) })) };
  c.context.standings = () => new Promise((come, fail) => answers.push({ come, fail }));
  c.run('seasonStandings = () => standings(); loadLadderPool = async () => [{ tag: "First#1", mmr: 1810 }]');
  const settle = () => new Promise((r) => setImmediate(r));
  const player = (tag, i) => ({ tag, rank: i + 1, pts: 1800 - i * 25, games: 10, wins: 7, losses: 3 });
  const table = (start) => ({ start, matches: 40, players: ['First#1', 'Second#2', 'Third#3', 'Fourth#4'].map(player) });
  c.get('seasonView')(box);
  return { c, box, all, removed, come: async (start = 1500) => { answers.forEach((a) => a.come(table(start))); await settle(); },
    fail: async () => { answers.forEach((a) => a.fail(new Error('no answer'))); await settle(); } };
}
const rules = (html) => [...html.matchAll(/<p class="muted small srule">([^<]*)<\/p>/g)].map((m) => m[1]);

test('the rule of the season stands over both tables before they come', async () => {
  const s = await season(), shown = rules(s.box.innerHTML), text = () => s.all('.srule').map((el) => s.c.get('esc')(el.textContent));
  assert.equal(shown.length, 2);
  assert.match(shown[0], /1500/);
  await s.come();
  assert.deepEqual(text(), shown, 'the tables bring the very same words');
  assert.match(s.all('.sbody-ladder')[0].innerHTML, /First/);
});

test('the starting points are those the table names', async () => {
  const s = await season();
  await s.come(1400);
  assert.match(s.all('.srule')[0].textContent, /1400/);
  assert.doesNotMatch(s.all('.srule')[0].textContent, /1500/);
});

// The markup without its words, numbers and addresses: what gives a card its size.
const frame = (html) => html.replace(/<b>.*?<\/b>/g, '<b></b>').replace(/<i class="tocome".*?<\/i><\/i>/g, '').replace(/ (href|role|aria-label|title|style)="[^"]*"/g, '').replace(/[\d.,%]+/g, '');

test('the cards of the first three have their full size from the start', async () => {
  const s = await season({ newDesign: true }), waiting = [...s.box.innerHTML.matchAll(/data-season-leaders="(\w+)">(.*?)<\/div>/g)];
  assert.deepEqual(waiting.map((m) => m[1]), ['w3c', 'ladder']);
  assert.equal(waiting[0][2].match(/class="season-leader p\d"/g).length, 3);
  assert.equal(waiting[0][2].match(/class="tocome" aria-hidden="true"/g).length, 12, 'the name and three numbers of each');
  assert.doesNotMatch(waiting[0][2], /href=/, 'a card with nobody in it leads nowhere');
  await s.come();
  const filled = s.all('[data-season-leaders="ladder"]')[0].innerHTML, badge = '<span class="mmr-league-icon"></span>';
  assert.match(filled, /href="\/player\/First%231"/);
  assert.doesNotMatch(filled, /tocome/);
  // The emblem of a player without a league is not drawn; its place is kept for those who have one, as the first three do.
  assert.equal(frame(waiting[1][2]), frame(filled).replace(/(<span class="season-leader-name">)(?!<span)/g, '$1' + badge));
});

test('a prize known beforehand has its line in the waiting card too', async () => {
  const { c } = await season();
  c.run('SPZ.data = { S1: [{ text: "Winner trophy", skin: "", note: "" }] }');
  assert.equal(c.run('seasonLeaderCards(null, 1)').match(/season-leader-reward/g).length, 1);
  assert.match(c.run('seasonLeaderCards(null, 1)'), /Winner trophy/);
});

test('when the tables do not come, nothing is left waiting', async () => {
  const s = await season({ newDesign: true });
  await s.fail();
  assert.match(s.all('#sbody')[0].innerHTML, /empty err/);
  assert.deepEqual([...s.removed].sort(), ['.loading', '.podium', '.season-leaders']);
});

test('a ladder under the other is not shown before the tables come, or fail to', async () => {
  const waits = (s) => /<div class="scols" data-waits>/.test(s.box.innerHTML) && s.all('.scols', 1)[0].gone !== 'data-waits';
  const s = await season(), failed = await season({ newDesign: true });
  assert.ok(waits(s) && waits(failed));
  await s.come(), await failed.fail();
  assert.ok(!waits(s) && !waits(failed));
  assert.ok(!waits(await season({ no: 2 })), 'a season that has not begun waits for nothing');
  // Its place stays, and only where the columns are one: not in the new design, which shows one ladder, be it the second.
  const sheet = await fs.readFile(new URL('../web/styles/integration.css', import.meta.url), 'utf8');
  assert.match(sheet, /\n@media \(max-width: 900px\) \{ html\.d2:not\(\.new-design\) \.scols\[data-waits\] > \.scol \+ \.scol \{ visibility: hidden; \} \}\n/);
});

test('the podium of a finished season has its full size from the start, and only there', async () => {
  const s = await season({ no: 0 }), waiting = [...s.box.innerHTML.matchAll(/class="sbody-\w+">(<div class="podium">.*?<\/div>)(.*?)<\/div><\/div>/g)];
  assert.equal(waiting.length, 2);
  assert.deepEqual(waiting[0][1].match(/pod p\d/g), ['pod p2', 'pod p1', 'pod p3']);
  assert.equal(waiting[0][1].match(/class="tocome" aria-hidden="true"/g).length, 6, 'the name and the points of each');
  assert.doesNotMatch(waiting[0][1], /href=/);
  assert.match(waiting[0][2], /class="loading"/, 'the table itself is still on its way');
  await s.come();
  const filled = s.all('.sbody-ladder')[0].innerHTML.match(/<div class="podium">.*?<\/div>/)[0];
  assert.match(filled, /href="\/player\/First%231"/);
  assert.equal(frame(waiting[1][1]), frame(filled));
  assert.doesNotMatch((await season()).box.innerHTML, /class="podium"/, 'a season that goes on has no podium');
  assert.doesNotMatch((await season({ no: 0, newDesign: true })).box.innerHTML, /class="podium"/, 'the new design has its cards');
});
